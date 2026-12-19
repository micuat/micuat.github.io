import raw from "choo/html/raw";
import html from "choo/html";

export default (state, emitter) => {
  function initHydra() {
    const bgImg = new Image();

    osc(1.2,0,1.5).modulate(osc(3,.3),1)
    .layer(shape(4,.18,0).r().scroll( .1, .1))
    .layer(shape(4,.18,0).r().scroll(-.1, .1))
    .layer(shape(4,.18,0).r().scroll(-.1,-.1))
    .layer(shape(4,.18,0).r().scroll( .1,-.1))
    .modulate(osc(6,.1).brightness(-0.5).color(0,1),0.1)
    .modulateRotate(osc(1,1).brightness(-0.5),.3)
    .scale(1.5)
    .modulateRotate(shape(999,0,1),()=>(document.documentElement.scrollTop || document.body.scrollTop)*0.01)
    // .modulate(
    //   osc(20,0.01).modulate(solid(()=>(document.documentElement.scrollTop || document.body.scrollTop)*0.05))
    //   .color(0,1),.1)
    .scale(1, ()=>(window.innerHeight/window.innerWidth))
    .out(o0)
  }
  emitter.on("DOMContentLoaded", () => {
    initHydra();
    if (state.route == ":project") {
      setTimeout(() => {
        document.getElementById(encodeURIComponent(state.params.project)).scrollIntoView({ behavior: "smooth", block: "start" }); 
      }, 100);
    }
  });
  emitter.on('navigate', () => {
    if (state.route == ":project") {
      setTimeout(() => {
        document.getElementById(encodeURIComponent(state.params.project)).scrollIntoView({ behavior: "smooth", block: "start" }); 
      }, 100);
    }
  })
}