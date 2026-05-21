function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5tYHBUmRnwr":
        Script1();
        break;
      case "5W9I0Op4YJZ":
        Script2();
        break;
      case "6Xn7pb90HbX":
        Script3();
        break;
      case "5hOTBtIuyaq":
        Script4();
        break;
      case "6KnTYvlqzHK":
        Script5();
        break;
      case "5jvkTSzRxgc":
        Script6();
        break;
      case "5x6WtNlrqVf":
        Script7();
        break;
      case "5tXRxclAawJ":
        Script8();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  const target = object('5V4jyF3wgna');
const duration = 1000;
const easing = 'ease-out';
const id = '6nRa64N9XBN';
const floatAmount = 5;
player.addForTriggers(
id,
target.animate(
[ {translate: `0 -${floatAmount}px` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  const target = object('5V4jyF3wgna');
const duration = 1000;
const easing = 'ease-out';
const id = '6nRa64N9XBN_reverse';
const floatAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {translate: `0 -${floatAmount}px` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  const target = object('6FsLRzvqQDk');
const duration = 1000;
const easing = 'ease-out';
const id = '5ndaC7REkhv';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function()
{
  const target = object('6FsLRzvqQDk');
const duration = 1000;
const easing = 'ease-out';
const id = '5ndaC7REkhv_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function()
{
  const target = object('6VuVztpyCJ0');
const duration = 1000;
const easing = 'ease-out';
const id = '64k8mgmJ26u';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script6 = function()
{
  const target = object('6VuVztpyCJ0');
const duration = 1000;
const easing = 'ease-out';
const id = '64k8mgmJ26u_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script7 = function()
{
  const target = object('5jxdvh5UIfD');
const duration = 1000;
const easing = 'ease-in-out';
const id = '65fR1p7CmVf';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script8 = function()
{
  const target = object('5jxdvh5UIfD');
const duration = 1000;
const easing = 'ease-in-out';
const id = '65fR1p7CmVf_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
