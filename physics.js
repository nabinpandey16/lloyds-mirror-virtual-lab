/* All optical calculations use millimetres. */
(function(root){
  const beta = (D,h,lambda) => lambda*D/(2*h);
  const pathDifference = (D,h,y) => 4*h*y/(Math.hypot(D,y+h)+Math.hypot(D,y-h));
  const reflectionPoint = (D,h,y) => D*h/(h+y);
  const bounds = (D,h,m,L) => {
    const a=Math.max(0,m-L/2), b=Math.min(D,m+L/2);
    return [h*(D/b-1),a===0?Infinity:h*(D/a-1)];
  };
  const overlaps = (D,h,y,m,L) => {
    const x=reflectionPoint(D,h,y);
    return y>=0 && x>=m-L/2 && x<=m+L/2 && x>0 && x<D;
  };
  const intensity = (D,h,y,lambda,overlap=true) =>
    overlap ? Math.sin(Math.PI*pathDifference(D,h,y)/lambda)**2 : .25;
  const api={beta,pathDifference,reflectionPoint,bounds,overlaps,intensity};
  if(typeof module!=='undefined') module.exports=api;
  else root.Optics=api;
})(typeof window!=='undefined'?window:this);
