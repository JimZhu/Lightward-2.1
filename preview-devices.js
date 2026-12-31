// Sample safe areas in points for layout review only. UIKit reports live insets in the app.
const screens = [
  ["iPhone SE (3)",375,667,20,0,0],
  ["iPhone 13 mini",375,812,50,34,50],
  ["iPhone 17e",390,844,47,34,47],
  ["iPhone 14 Plus",428,926,47,34,47],
  ["iPhone 16",393,852,59,34,59],
  ["iPhone 16 Plus",430,932,59,34,59],
  ["iPhone 18 Pro",402,874,62,34,62],
  ["iPhone Air",420,912,62,34,62],
  ["iPhone 18 Pro Max",440,956,62,34,62]
];
function previewViewport(name, landscape = false) {
  const phone=screens.find(row => row[0] === name);
  const defaults={fw:0,fh:0,x:0,y:0,regular:false,sideBar:false,cameraBottom:0,reservedTop:0};
  if (phone) {
    const [,w,h,top,bottom,edge]=phone;
    return {...defaults,...(landscape
      ? {w:h,h:w,top:0,bottom:bottom?21:0,left:edge,right:edge,regular:w>=420}
      : {w,h,top,bottom,left:0,right:0})};
  }
  const [w,h,x=0,y=0,fw=0,fh=0]=poses[name];
  const sideBar=!["分屏","小窗","外屏横向"].includes(name);
  return {...defaults,w,h,x,y,fw,fh,regular:w>=600&&h>450&&name!=="外屏横向",
    top:sideBar?6:22,left:5,right:sideBar?60:5,bottom:16,sideBar,
    cameraBottom:sideBar?38:0,reservedTop:sideBar?140:0};
}
const poses={
  "外屏":[466,678], "外屏横向":[678,466], "展开":[951,669], "内屏竖向":[669,951],
  "书本":[951,669,464,0,23,669], "上下半折":[669,951,0,464,669,23],
  "分屏":[320,600],"小窗":[360,470]
};
