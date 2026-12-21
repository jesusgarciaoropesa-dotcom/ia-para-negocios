#!/bin/bash
# Cuando las voces estén hechas (centro._voces_pend sin pendientes): renderiza un reel, portada, historia y miniatura y lo sube.
# uso: terminar.sh <slug> <t_portada> '<texto portada>' <color>
set -e
A=$(cd "$(dirname "$0")" && pwd); S=$1; R=/home/claude/ia-para-negocios; cd $R
python3 $A/prep_comp.py configs/$S.json herramientas/redes/escenas/$S | tail -1
(cd herramientas/redes/escenas/$S && python3 sfx.py)
cd herramientas/redes; mkdir -p /tmp/$S
python3 render_escena.py escenas/$S /tmp/$S/escena.mp4 suave | tail -1
python3 $A/portada_sin_mundo.py $PWD/escenas/$S/escena.html /tmp/$S/portada.jpg "{\"t\":$2,\"cam\":[540,610,1],\"texto\":\"$3\",\"pos\":\"arriba\",\"color\":\"$4\"}" | tail -1
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 /tmp/$S/escena.mp4)
ffmpeg -v error -y -ss $(python3 -c "print($D-2)") -i /tmp/$S/escena.mp4 -frames:v 1 -q:v 3 /tmp/$S/final.jpg
python3 historia_video.py /tmp/$S/escena.mp4 12 /tmp/$S/final.jpg /tmp/$S/historia.mp4 | tail -1
ffmpeg -v error -i /tmp/$S/escena.mp4 -vf "fps=2,scale=150:266,tile=12x7" -frames:v 1 -y /tmp/$S/hoja.jpg
python3 -c "
from PIL import Image;import base64,io
im=Image.open('/tmp/$S/portada.jpg').resize((90,160));b=io.BytesIO();im.save(b,'JPEG',quality=70);open('$R/reels/minis/$S.txt','w').write('data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode())"
cp /tmp/$S/escena.mp4 $R/reels/$S.mp4; cp /tmp/$S/portada.jpg $R/reels/$S-portada.jpg; cp /tmp/$S/historia.mp4 $R/reels/$S-historia.mp4
cd $R && git add reels/$S* reels/minis/$S.txt herramientas/redes/escenas/$S && git -c user.name="Jesús" -c user.email="jesusgarciaoropesa-dotcom@users.noreply.github.com" commit -qm "Reel $S renderizado con voces" && git push -q origin redes
echo "listo $S ($D s) — falta: revisar /tmp/$S/hoja.jpg y dar de alta en centro.publicaciones"
