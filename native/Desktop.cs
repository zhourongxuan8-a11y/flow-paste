using System;
using System.Text;
using System.Runtime.InteropServices;
using Windows.Graphics.Imaging;
using Windows.Media.Ocr;
using Windows.Storage;
using Windows.Storage.Streams;
using System.Threading.Tasks;
using System.Text.RegularExpressions;

static class Desktop {
  [StructLayout(LayoutKind.Sequential)] struct Rect {public int x,y,r,b;}
  [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr h,out Rect r);
  [DllImport("user32.dll")] static extern int GetClassName(IntPtr h,StringBuilder s,int n);
  [DllImport("user32.dll")] static extern bool SetProcessDPIAware();
  public static int Full() {
    SetProcessDPIAware();
    var h=GetForegroundWindow();
    var name=new StringBuilder(128);
    GetClassName(h,name,128);
    Rect rect;
    if (name.ToString()=="WorkerW" || name.ToString()=="Progman" || name.ToString()=="Shell_TrayWnd") return 0;
    if(!GetWindowRect(h,out rect))return 0;
    var screen=System.Windows.Forms.Screen.FromPoint(System.Windows.Forms.Cursor.Position).Bounds;
    Console.WriteLine(rect.x<=screen.Left && rect.y<=screen.Top && rect.r>=screen.Right && rect.b>=screen.Bottom ? "full":"ok");
    return 0;
  }
  static T Wait<T>(Windows.Foundation.IAsyncOperation<T> op) {
    while(op.Status==Windows.Foundation.AsyncStatus.Started) System.Threading.Thread.Sleep(12);
    return op.GetResults();
  }
  static string Read(OcrEngine engine,string path) {
    var file=Wait(StorageFile.GetFileFromPathAsync(path));
    using(var stream=Wait(file.OpenAsync(FileAccessMode.Read))){
      var decoder=Wait(BitmapDecoder.CreateAsync(stream));
      double factor=Math.Min(1.0,(double)OcrEngine.MaxImageDimension/Math.Max(decoder.PixelWidth,decoder.PixelHeight));
      factor=Math.Min(factor,Math.Sqrt(12000000.0/decoder.PixelWidth/decoder.PixelHeight));
      var transform=new BitmapTransform(){ScaledWidth=(uint)Math.Max(1,decoder.PixelWidth*factor),ScaledHeight=(uint)Math.Max(1,decoder.PixelHeight*factor)};
      using(var bmp=Wait(decoder.GetSoftwareBitmapAsync(BitmapPixelFormat.Bgra8,BitmapAlphaMode.Ignore,transform,ExifOrientationMode.IgnoreExifOrientation,ColorManagementMode.DoNotColorManage))){
        var result=Wait(engine.RecognizeAsync(bmp));
        var text=new StringBuilder();
        foreach(var line in result.Lines){
          var clean=Regex.Replace(line.Text,@"(?<=[\u3400-\u9fff])\s+(?=[\u3400-\u9fff])","");
          text.AppendLine(Regex.Replace(clean,@"\s*([@./:：])\s*","$1"));
        }
        return text.ToString().Trim();
      }
    }
  }
  public static int Worker(){
    var engine=OcrEngine.TryCreateFromUserProfileLanguages();
    if(engine==null && OcrEngine.AvailableRecognizerLanguages.Count>0)
      engine=OcrEngine.TryCreateFromLanguage(OcrEngine.AvailableRecognizerLanguages[0]);
    string s;
    while((s=Console.ReadLine())!=null){
      try{
        if(engine==null)Console.WriteLine("missing");
        else {
          string path=Encoding.UTF8.GetString(Convert.FromBase64String(s));
          string text=Read(engine,path);
          Console.WriteLine("ok:"+Convert.ToBase64String(Encoding.UTF8.GetBytes(text)));
        }
      }catch{Console.WriteLine("error");}
      Console.Out.Flush();
    }
    return 0;
  }
}



