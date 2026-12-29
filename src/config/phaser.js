import Phaser from 'phaser'
export function play(canvas,frame){
 new Phaser.Game({type:Phaser.CANVAS,parent:'game',width:innerWidth,height:innerHeight,scale:{mode:Phaser.Scale.RESIZE},pixelArt:true,audio:{noAudio:true},scene:{
 create(){this.textures.addCanvas('world',canvas);this.screen=this.add.image(0,0,'world').setOrigin(0)},
 update(_,delta){frame(delta);this.screen.texture.setSize(canvas.width,canvas.height);this.screen.setDisplaySize(this.scale.width,this.scale.height)}
 }})
}
