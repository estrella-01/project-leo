import fs from 'node:fs'
const html=fs.readFileSync('dist/index.html','utf8').replace(/<script [^>]*src="(.+?)"><\/script>/,(_,src)=>'<script type="module">'+fs.readFileSync('dist/'+src,'utf8')+'</script>').replace(/<link [^>]*href="(.+?)">/,(_,src)=>'<style>'+fs.readFileSync('dist/'+src,'utf8')+'</style>')
const tracks={}
for(const name of ['aventura-suave','exploracion','accion','final','paraiso-lunar','mensaje-estrella']){
 const path='dist/assets/audio/'+name+'.mp3'
 if(fs.existsSync(path))tracks[name]='data:audio/mpeg;base64,'+fs.readFileSync(path,'base64')
}
fs.writeFileSync('PROJECT-LEO.html',html.replace('<script type="module">',()=>'<script type="module">window.leoAudio='+JSON.stringify(tracks)+';'))
