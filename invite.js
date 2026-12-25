function drawInvite(c,name,date){return new Promise(function(ok,no){var i=new Image();i.onload=function(){c.width=1024;c.height=1536;var x=c.getContext('2d');x.drawImage(i,0,0,1024,1536);x.fillStyle='#14145a';x.textBaseline='middle';
function t(s,px,y){var f=38;do{x.font='bold '+f+'px Hind, sans-serif'}while(x.measureText(s).width>955-px&&--f>18);x.fillText(s,px,y)}
if(date)t(date.split('-').reverse().join('-'),385,1170);t(name,345,1253);ok()};i.onerror=no;i.src='images/invite.jpg'})}
