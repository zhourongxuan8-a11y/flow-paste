// Windows x64. Runs only when at least one explicit abbreviation is enabled.
// The matcher retains a trie node, never a stream of typed characters.
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Text;
using System.Windows.Forms;
using System.Threading;

class Expand {
    sealed class Node {
        public Dictionary<int,Node> edges=new Dictionary<int,Node>();
        public string replacement;
        public int length;
    }
    static Node root=new Node(), current;
    static HashSet<string> excluded=new HashSet<string>(StringComparer.OrdinalIgnoreCase);
    static IntPtr owner, focus;
    static int stamp, parent;
    static Hook keyboard=Key, mouse=Mouse;
    delegate IntPtr Hook(int code,IntPtr message,IntPtr data);
    [DllImport("user32.dll")] static extern IntPtr SetWindowsHookEx(int id,Hook h,IntPtr mod,int tid);
    [DllImport("user32.dll")] static extern bool UnhookWindowsHookEx(IntPtr h);
    [DllImport("user32.dll")] static extern IntPtr CallNextHookEx(IntPtr h,int code,IntPtr m,IntPtr data);
    [DllImport("kernel32.dll")] static extern IntPtr GetModuleHandle(string name);
    [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] static extern int GetWindowThreadProcessId(IntPtr h,out int pid);
    [DllImport("user32.dll")] static extern short GetAsyncKeyState(int k);
    [DllImport("user32.dll")] static extern IntPtr GetKeyboardLayout(int tid);
    [DllImport("user32.dll")] static extern bool GetGUIThreadInfo(int tid,ref Gui g);
    [DllImport("user32.dll")] static extern IntPtr SendMessageTimeout(IntPtr h,int msg,IntPtr w,IntPtr l,int flags,int timeout,out IntPtr value);
    [DllImport("user32.dll")] static extern uint SendInput(uint n,Input[] inputs,int size);
    [StructLayout(LayoutKind.Sequential)] struct Gui {
        public int size,flags;
        public IntPtr active,focused,capture,menu,move,caret;
        public int l,t,r,b;
    }
    [StructLayout(LayoutKind.Explicit,Size=40)] struct Input {
        [FieldOffset(0)] public uint type;
        [FieldOffset(8)] public ushort vk;
        [FieldOffset(10)] public ushort scan;
        [FieldOffset(12)] public uint flags;
    }
    static IntPtr Focus(int tid){
        Gui g=new Gui();g.size=Marshal.SizeOf(g);
        return GetGUIThreadInfo(tid,ref g)?g.focused:IntPtr.Zero;
    }
    static bool Allowed(){
        owner=GetForegroundWindow();
        int pid,tid=GetWindowThreadProcessId(owner,out pid);
        if(pid==0||pid==parent||owner==IntPtr.Zero)return false;
        // Only expand literal ASCII input with the English keyboard layout.
        if((GetKeyboardLayout(tid).ToInt64()&1023)!=9)return false;
        focus=Focus(tid);
        if(focus==IntPtr.Zero)return false;
        using(var p=Process.GetProcessById(pid)){
            string file=p.ProcessName+".exe";
            if(file=="Flow Paste.exe"||file=="Paste Local.exe"||excluded.Contains(file)||excluded.Contains(p.ProcessName))return false;
        }
        IntPtr password;
        return SendMessageTimeout(focus,0xd2,IntPtr.Zero,IntPtr.Zero,2,15,out password)!=IntPtr.Zero&&password==IntPtr.Zero;
    }
    static void Pair(List<Input> list,ushort key,ushort scan,uint flags){
        list.Add(new Input{type=1,vk=key,scan=scan,flags=flags});
        list.Add(new Input{type=1,vk=key,scan=scan,flags=flags|2});
    }
    static bool Match(int key){
        if(GetAsyncKeyState(17)<0||GetAsyncKeyState(18)<0||GetAsyncKeyState(16)<0||GetAsyncKeyState(91)<0||GetAsyncKeyState(92)<0){current=null;return false;}
        int now=Environment.TickCount;
        if(key==186){current=null;if(Allowed()){current=root;stamp=now;}return false;}
        Node node=current;
        current=null;
        if(node==null||unchecked((uint)(now-stamp))>4000||owner!=GetForegroundWindow()||focus!=Focus(0))return false;
        if(key!=32){node.edges.TryGetValue(key,out current);stamp=now;return false;}
        if(node.replacement==null)return false;
        var input=new List<Input>();
        for(int i=0;i<node.length;i++)Pair(input,8,0,0);
        var parts=node.replacement.Replace("\r\n","\n").Split(new string[]{"{{光标}}"},StringSplitOptions.None);
        foreach(char c in string.Join("",parts))Pair(input,0,(ushort)(c=='\n'?'\r':c),4);
        if(parts.Length==2){
            int back=new System.Globalization.StringInfo(parts[1]).LengthInTextElements;
            for(int i=0;i<back;i++)Pair(input,37,0,1);
        }
        return owner==GetForegroundWindow() && SendInput((uint)input.Count,input.ToArray(),40)>0;
    }
    static IntPtr Key(int code,IntPtr m,IntPtr data){
        try{
            if(code>=0&&m.ToInt32()==256&&(Marshal.ReadInt32(data,8)&16)==0){
                int k=Marshal.ReadInt32(data);
                if((current!=null||k==186)&&Match(k))return (IntPtr)1;
            }
        }catch{current=null;}
        return CallNextHookEx(IntPtr.Zero,code,m,data);
    }
    static IntPtr Mouse(int code,IntPtr m,IntPtr data){
        if(code>=0&&m.ToInt32()!=512)current=null;
        return CallNextHookEx(IntPtr.Zero,code,m,data);
    }
    static string Decode(string s){return Encoding.UTF8.GetString(Convert.FromBase64String(s));}
    public static int Main(string[] args){
        if(args[0]=="ocr") return Desktop.Worker(); if(args[0]=="full")return Desktop.Full();
        if(args[0]=="caret"){
            var target=GetForegroundWindow();
            int count=int.Parse(args[1]);
            if(count<1||count>10000||target==IntPtr.Zero)return 1;
            var keys=new List<Input>();
            for(int i=0;i<count;i++)Pair(keys,37,0,1);
            Thread.Sleep(45);
            if(target!=GetForegroundWindow()||GetAsyncKeyState(17)<0||GetAsyncKeyState(16)<0||GetAsyncKeyState(18)<0)return 1;
            return SendInput((uint)keys.Count,keys.ToArray(),40)==keys.Count?0:1;
        }
        parent=int.Parse(args[0]);
        string line;
        while((line=Console.ReadLine())!=null&&line!="."){
            if(line.StartsWith("!")){excluded.Add(Decode(line.Substring(1)));continue;}
            string[] pair=line.Split(':');
            Node node=root;
            foreach(char c in pair[0].Substring(1).ToUpperInvariant()){
                if(!node.edges.ContainsKey(c))node.edges[c]=new Node();
                node=node.edges[c];
            }
            node.replacement=Decode(pair[1]);node.length=pair[0].Length;
        }
        var mod=GetModuleHandle(null);
        var k=SetWindowsHookEx(13,keyboard,mod,0);
        var m=SetWindowsHookEx(14,mouse,mod,0);
        if(k==IntPtr.Zero||m==IntPtr.Zero)return 2;
        new Thread(()=>{Console.ReadLine();Environment.Exit(0);}){IsBackground=true}.Start();
        Console.WriteLine("ready");Console.Out.Flush();
        Application.Run();
        UnhookWindowsHookEx(k);UnhookWindowsHookEx(m);
        return 0;
    }
}

