import AppKit
func canvas(_ w:Int,_ h:Int, _ file:String,_ draw:(CGContext)->Void){
 let bmp = NSBitmapImageRep(bitmapDataPlanes:nil,pixelsWide:w,pixelsHigh:h,bitsPerSample:8,samplesPerPixel:4,hasAlpha:true,isPlanar:false,colorSpaceName:.deviceRGB,bytesPerRow:0,bitsPerPixel:0)!
 let g = NSGraphicsContext(bitmapImageRep:bmp)!
 NSGraphicsContext.current=g
 draw(g.cgContext)
 try! bmp.representation(using:.png,properties:[:])!.write(to:URL(fileURLWithPath:"assets/"+file+".png"))
}
func knot(_ c:CGContext){
 func point(_ t:Double)->(Double,Double,Double){
  let a = t*2+0.35, r=129+48*cos(t*3)
  return (r*sin(a),r*cos(a),75*sin(t*3))
 }
 let times=(0..<330).map{Double($0)*2*Double.pi/330}.sorted{point($0).2 < point($1).2}
 for t in times {
  let (x,y,z)=point(t), (u,v,w)=point(t+0.001)
  let depth=(z+75)/150
  let radius=49+9*depth
  let short=radius*abs(w-z)/hypot(hypot(u-x,v-y),w-z)
  c.saveGState()
  c.translateBy(x:x,y:y)
  c.rotate(by:atan2(v-y,u-x))
  c.setFillColor(red:0.047,green:0.062,blue:0.06,alpha:1)
  c.setStrokeColor(red:0.32+0.48*depth,green:0.47+0.53*depth,blue:0.14+0.26*depth,alpha:1)
  c.setLineWidth(0.95)
  c.addEllipse(in:CGRect(x:-short,y:-radius,width:2*short,height:2*radius))
  c.drawPath(using:.fillStroke)
  c.restoreGState()
 }
}
canvas(1440,1440,"knot"){c in
 c.translateBy(x:720,y:680);c.scaleBy(x:3,y:3);knot(c)
}
canvas(1200,630,"social"){c in
 c.setFillColor(red:0.05,green:0.06,blue:0.06,alpha:1);c.fill(CGRect(x:0,y:0,width:1200,height:630))
 let lime = NSColor(red:0.78,green:1,blue:0.39,alpha:1)
 for (text,y,size,color) in [("Matías Narganes",330,76,NSColor.white),("Senior Full Stack Engineer",250,41,lime),(".NET    /    Angular    /    SQL Server",160,27,NSColor.white)]{
  (text as NSString).draw(at:CGPoint(x:62,y:y),withAttributes:[.font:NSFont.systemFont(ofSize:CGFloat(size),weight:.semibold),.foregroundColor:color])
 }
 c.translateBy(x:918,y:300);c.scaleBy(x:1.12,y:1.12);knot(c)
}
