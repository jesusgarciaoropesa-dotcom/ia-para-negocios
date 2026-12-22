import sys,json
S,fecha,texto_f,tags,demo=sys.argv[1],sys.argv[2],sys.argv[3],sys.argv[4],sys.argv[5]
texto=open(texto_f).read().strip(); import os; dmf=os.path.join(os.path.dirname(texto_f),'dm-'+S+'.txt'); dm=open(dmf).read().strip() if os.path.exists(dmf) else None; mini=open(f'/tmp/{S}/mini.txt').read()
v="?v="+fecha.replace("-","")+"1930"; base=f"https://raw.githubusercontent.com/jesusgarciaoropesa-dotcom/ia-para-negocios/redes/reels/{S}"
pal=json.load(open(f'/home/claude/ia-para-negocios/configs/{S}.json'))['palabra']
arr=lambda xs:"array["+",".join("'"+x+"'" for x in xs)+"]"
print(f"""insert into centro.publicaciones (proyecto_id,tipo,texto,texto_facebook,hashtags,archivos,redes,estado,programada_para,portada,historia,palabra,guia,miniaturas,respuesta)
values ('ead8ee82-9129-40c7-b738-19635ec6cc36','reel',$t${texto}$t$,$t${texto}$t$,{arr(tags.split(','))},{arr([base+'.mp4'+v])},array['instagram','facebook'],'para_revisar',
'{fecha} 19:30:00 Europe/Madrid','{base}-portada.jpg{v}','{base}-historia.mp4{v}','{pal}','https://iando.xyz/demos/{demo}/?utm_source=instagram&utm_medium=dm',array['{mini}'],{('$r$'+dm+'$r$') if dm else 'null'}) returning id, programada_para;""")
