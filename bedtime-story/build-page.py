"""Refresh the static story cards and structured catalog after editing catalog.json."""
import html
import json
from pathlib import Path
import re

root = Path(__file__).resolve().parent
catalog = json.loads((root / 'catalog.json').read_text())
page = root / 'index.html'
source = page.read_text()

def esc(value):
    return html.escape(str(value), quote=True)

def copy(tag, text, translations=None, **attrs):
    if translations:
        attrs.update({'data-copy-'+k.lower(): v for k,v in translations.items()})
        attrs['data-bedtime-copy'] = text
    attributes = ''.join(f' {k}="{esc(v)}"' for k,v in attrs.items())
    return f'<{tag}{attributes}>{esc(text)}</{tag}>'

ui = catalog['interface']
def label(key, tag, **attrs):
    strings=ui[key]
    return copy(tag,strings['en'],{k:v for k,v in strings.items() if k!='en'},**attrs)

def card(e, chapter):
    num=f"{e['number']:02}"
    episode=e['id']
    title=e['title']
    translations=e.get('translations',{})
    cover=e.get('cover')
    published=e['status']=='published'
    assert published == bool(e.get('youtubeId'))
    assert not published or re.fullmatch(r'[\w-]{11}',e['youtubeId'])
    image=f'<img class="story-thumbnail" src="{esc(cover)}" width="960" height="540" alt="{esc(title)}" loading="lazy" decoding="async">' if cover else ''
    player=''
    action=''
    if published:
        player=f'<div class="story-player" data-video="{esc(e["youtubeId"])}" data-start="{e["start"]}" data-story-title="{esc(title)}">{image}</div>'
        action=f'<button class="story-start" type="button" aria-label="Play episode {num}" aria-describedby="{episode}-title"><span class="story-play-icon" aria-hidden="true"><img src="/assets/img/youtube-play-red.webp" width="80" height="80" alt=""></span></button>'
    else:
        player=f'<div class="story-preview">{image or "<span class=story-placeholder aria-hidden=true>✦</span>"}{label("soon","span",**{"class":"chapter-soon"})}</div>'
    heading=copy('h3',title,{k:v[0] for k,v in translations.items()},id=episode+'-title')
    desc=copy('p',e['description'],{k:v[1] for k,v in translations.items()},**{'class':'story-description'})
    theme=copy('p',', '.join(e['learningThemes']),{k:v[2] for k,v in translations.items()})
    fallback=f'<a class="chapter-watch" href="{esc(e["youtubeUrl"])}">{label("youtube","span")}</a>' if published else ''
    return f"""<article class="story-card" aria-labelledby="{episode}-title" data-status="{e['status']}">
{player}
<div class="story-body"><div class="story-episode-row"><span class="story-episode">EP.{num}</span>{action}</div>
{heading}{desc}<div class="story-lesson">{label('learn','strong')}<ul><li>{theme}</li><li>{label('discuss','span')}</li></ul></div>{fallback}
</div></article>"""

chapters=catalog['chapters']
episodes=[e for e in catalog['episodes'] if e['status']!='hidden']
featured=max((e for e in episodes if e['status']=='published'),key=lambda e:e['number'])
filters=[label('all','button',type='button',**{'data-chapter-filter':'all','aria-pressed':'true'})]
sections=[]
for chapter in chapters:
    t=chapter['translations']
    key=chapter['id']
    filters.append(copy('button',t['en']['filter'],{k:v['filter'] for k,v in t.items() if k!='en'},type='button',**{'data-chapter-filter':key,'aria-pressed':'false'}))
    title=copy('h2',t['en']['title'],{k:v['title'] for k,v in t.items() if k!='en'},id=f'chapter-{key}')
    description=copy('p',t['en']['description'],{k:v['description'] for k,v in t.items() if k!='en'})
    children=[]
    is_upcoming=False
    for e in episodes:
        if e['chapterId']!=key: continue
        if e['status']=='coming_soon' and not is_upcoming:
            children.append(label('soon','h3',**{'class':'chapter-upcoming-title'}))
            is_upcoming=True
        children.append(card(e,chapter))
    sections.append(f'<section class="bedtime-chapter accent-{esc(chapter["accent"])}" data-chapter="{esc(key)}" aria-labelledby="chapter-{esc(key)}"><header>{title}{description}</header><div class="story-grid">{"".join(children)}</div></section>')
featured_title=copy('a',featured['title'],{k:v[0] for k,v in featured.get('translations',{}).items()},href=f"#{featured['id']}-title",**{'data-featured-link':''})
generated='\n'.join([
    '<section class="chapter-intro">',
    label('tagline','h2'),
    label('intro','p'),
    label('audience','p',**{'class':'chapter-audience'}),
    '</section>',
    f'<nav class="chapter-filter" aria-label="Story chapters">{"".join(filters)}</nav>',
    f'<aside class="chapter-featured">{label("featured","strong")} {featured_title}</aside>',
    *sections,
    f'<section class="chapter-parent">{label("parentHeading","h2")}{label("parentInfo","p")}{label("playInfo","p")}{label("privacy","p")}</section>',
])
data={'@context':'https://schema.org','@type':'ItemList','name':'Sweet Dreams with Momo','itemListElement':[{'@type':'ListItem','position':e['number'],'name':e['title'],'url':'https://momokidslab.com/bedtime-story/#'+e['id']+'-title'} for e in episodes]}
source,count=re.subn(r'(?s)(<!-- catalog:start -->).*?(<!-- catalog:end -->)',lambda m:m[1]+'\n'+generated+'\n'+m[2],source)
assert count==1
source,count=re.subn(r'(?s)(<script type="application/ld\+json" id="bedtime-catalog-seo">).*?(</script>)',lambda m:m[1]+json.dumps(data,ensure_ascii=False).replace('<','\\u003c')+m[2],source)
assert count==1
page.write_text(source)

