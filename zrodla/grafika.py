# Przygotowuje obrazek armii: python3 zrodla/grafika.py obraz.jpg id-armii (id jak nazwa pliku w dane/)
import sys,os
from PIL import Image,ImageOps
w,a=sys.argv[1:3];z=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
assert os.path.exists(os.path.join(z,'dane',a+'.json')),'nieznana armia: '+a
o=ImageOps.fit(ImageOps.exif_transpose(Image.open(w)).convert('RGB'),(1080,576),Image.LANCZOS)
c=os.path.join(z,'grafiki',a+'.webp');o.save(c,quality=66,method=6);print(c,os.path.getsize(c)//1024,'KB')
