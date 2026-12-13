# Builds the VK portfolio from the original presentations: cuts off the bottom (and in two cases the top)
# where studio logos and social links sit, then makes square WebP sizes for the site.
# Usage: python scripts/vk-works.py "<folder with originals>"
import sys, os
from PIL import Image, ImageFilter, ImageEnhance
src = sys.argv[1]
# index in sorted folder listing: (slug, name, top cut, bottom cut) — cuts are fractions of the height
W = {
 0: ('apgreyd-istoriy', 'Апгрейд историй', 0, 1), 1: ('graff-street', 'Graff Street', 0, 1),
 2: ('barbershop', 'Мужской барбершоп', 0, 1), 3: ('printy', 'Принты', 0, .87),
 4: ('fast', 'Федерация «Фаст»', 0, .91), 5: ('khudyakov', 'Семён Худяков', 0, .86),
 6: ('oskar-markov', 'Оскар Марков', 0, 1), 7: ('target-boty', 'Таргет и чат-боты', 0, .86),
 8: ('dvizh', 'Движ', 0, 1), 9: ('narashchivanie', 'Наращивание ресниц', 0, 1),
 10: ('buhgalter', 'Бухгалтер онлайн-школ', 0, 1), 11: ('cult-sneaker', 'Cult Sneaker', 0, 1),
 12: ('vypusknye-albomy', 'Выпускные альбомы', 0, .85), 13: ('tsifrovoy-dom', 'Цифровой дом', 0, 1),
 14: ('ekspert', 'Эксперт', 0, .88), 15: ('bang-media', 'Bang Media', 0, 1),
 16: ('vydelyu-biznes', 'Выделю ваш бизнес', 0, .85), 17: ('istoriya-uspekha', 'История успеха', 0, .9),
 18: ('nicma', 'Nicma', 0, .8), 19: ('minoro', 'Minoro Prod', .12, 1),
 21: ('tochka-pk', 'Точка ПК', 0, 1), 22: ('metod-effekto', 'Метод Эффекто', 0, .9),
 23: ('elena-tikhonova', 'Елена Тихонова', 0, .9), 24: ('upakovka-gl', 'Брендированная упаковка', 0, .9),
 25: ('andrey-dikey', 'Андрей Дикей', 0, .915), 26: ('nemafia', 'Nemafia', .1, .89),
 27: ('street-feat', 'Street Feat', 0, .9), 28: ('trek-trend', 'Trek & Trend', 0, .85),
 29: ('tm-design', 'TM Design', 0, .9), 31: ('stilist', 'Стилист по волосам', 0, .69),
 32: ('minoro-covers', 'Minoro — обложки', 0, 1), 33: ('shashlyk', 'Доставка шашлыка', 0, .9),
 35: ('voiny-dukha', 'Воины духа', 0, 1), 36: ('olesya-ivanova', 'Олеся Иванова', 0, 1),
 37: ('sergey-didenko', 'Сергей Диденко', 0, .8), 38: ('black-art', 'Black Art Tattoo', 0, .915),
 39: ('masterskaya-molodosti', 'Мастерская молодости', 0, .85), 40: ('black-price', 'Black Price', 0, .9),
 41: ('nays-devays', 'Найс Девайс', 0, .92), 42: ('andrey-bakhchev', 'Андрей Бахчев', 0, .76),
 43: ('epltreyd', 'Эплтрейд', 0, .92),
}
files = sorted(os.listdir(src))
out = 'public/works'
for f in os.listdir(out): os.remove(os.path.join(out, f))
for i, (slug, name, top, bot) in W.items():
  im = Image.open(os.path.join(src, files[i])).convert('RGB')
  w, h = im.size
  im = im.crop((0, round(h * top), w, round(h * bot))); w, h = im.size
  if w / h > 1.2:  # wide cover: put on a square of its own blurred, darkened background
    s = w; bg = im.resize((s, s), Image.LANCZOS).filter(ImageFilter.GaussianBlur(60))
    bg = ImageEnhance.Brightness(bg).enhance(.55); bg.paste(im, (0, (s - h) // 2)); sq = bg
  elif h / w > 1.2:  # tall: square window from the top
    sq = im.crop((0, 0, w, w))
  else:  # near square: centred square
    s = min(w, h); sq = im.crop(((w - s) // 2, 0, (w - s) // 2 + s, s))
  for suf, size, q in (('-lg', 1200, 82), ('', 400, 80), ('-md', 240, 80), ('-sm', 96, 80)):
    sq.resize((size, size), Image.LANCZOS).save(f'{out}/{slug}{suf}.webp', 'WEBP', quality=q, method=6)
print(len(W), 'works')
for i, (slug, name, *_ ) in W.items(): print(f"    {{ file: '{slug}', name: '{name}' }},")
