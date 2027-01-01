from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor, white
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import ImageReader
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from xml.sax.saxutils import escape
import pypdfium2 as pdfium
from PIL import Image
from PyPDF2 import PdfReader

ROOT=Path(__file__).resolve().parent
W,H=A4
N=HexColor('#172554'); B=HexColor('#2563eb'); S=HexColor('#334155'); G=HexColor('#64748b'); L=HexColor('#e2e8f0'); BG=HexColor('#f1f5f9'); BLUEBG=HexColor('#eff6ff')
for name,fn in [('A','Arial.ttf'),('AB','Arial Bold.ttf')]:
    pdfmetrics.registerFont(TTFont(name,'/System/Library/Fonts/Supplemental/'+fn))
D={
'en':dict(title=['10 red flags','when sourcing','suppliers in Thailand'],subtitle='A practical supplier qualification guide for manufacturing leaders and sourcing teams',tag='FIELD GUIDE  /  SUPPLIER QUALIFICATION',cover='Before you commit, test the evidence behind the promises.',by='20 years of industrial experience • Independent local support in Asia',usage='How to use this guide',intro='Use these ten signals as prompts for verification, not as a verdict on a country or a supplier. A weak answer may be a genuine maturity gap, a language issue or an incomplete record. The important question is whether the supplier can demonstrate control of the risks relevant to your product.',steps=[('Before the visit','Define critical product requirements, expected demand, applicable regulatory obligations and the consequences of failure.'),('On the shop floor','Select actual orders, lots and operations yourself. Compare documents with practice and speak directly with the people responsible.'),('After the audit','Record objective evidence, an owner and a due date for each unresolved issue. Match the decision to risk and agree a pilot or follow-up as needed.')],status=[('VERIFIED','Adequate evidence for the product and agreed scope.'),('OPEN','Evidence incomplete; agree actions and release conditions.'),('CRITICAL','Material risk not controlled; pause the affected commitment pending resolution.')],statushead='Three decision states',note='Not a certification audit or a substitute for product-specific, legal or regulatory requirements. A single critical issue can outweigh numerous positive observations.',sections=['Capacity & records','Supply-chain control & communication','Quality governance','Traceability & feasibility','People & ramp-up'],labels=['WHY IT MATTERS','EVIDENCE TO REQUEST','QUESTION OR TEST','WHEN TO PAUSE'],worksheet='Supplier qualification worksheet',worksub='Use during a visit or follow-up. Record evidence or next action against each signal; assign one decision state.',fields='Supplier / site: ________________________    Product / scope: ________________________',date='Date: ___________________    Auditor: ___________________    Follow-up: ___________________',col=['Signal','Evidence / action / owner / due date','State'],legend='V = Verified    O = Open    C = Critical',decision='Next decision:   □ Proceed within scope     □ Conditional pilot     □ Pause / clarify',cta='Need an independent view before committing?',ctatext='LEANOVEX combines independent on-site support in Asia with 20 years of industrial experience, from supplier qualification to operational improvement. Discuss your scope, risks and the level of evidence you need.',button='Discuss your supplier audit',resources='Explore more practical resources',footer='Supplier qualification field guide',short=['Lead times','Production records','Subcontracting','Technical communication','Quality controls','Decision authority','Traceability','Feasibility review','Skills & staffing','Volume commitments']),
'fr':dict(title=['10 signaux d’alerte','pour sélectionner','des fournisseurs en Thaïlande'],subtitle='Un guide pratique de qualification destiné aux responsables industriels et aux équipes achats',tag='GUIDE TERRAIN  /  QUALIFICATION FOURNISSEURS',cover='Avant de vous engager, vérifiez les preuves derrière les promesses.',by='20 ans d’expérience industrielle • Appui local indépendant en Asie',usage='Comment utiliser ce guide',intro='Ces dix signaux sont des pistes de vérification, pas un verdict sur un pays ou un fournisseur. Une réponse faible peut refléter un écart de maturité, une difficulté linguistique ou un dossier incomplet. L’essentiel est de vérifier si le fournisseur peut démontrer la maîtrise des risques propres à votre produit.',steps=[('Avant la visite','Définissez les exigences produit critiques, la demande attendue, les obligations réglementaires applicables et les conséquences d’une défaillance.'),('Sur le terrain','Sélectionnez vous-même des ordres, lots et opérations réels. Comparez documents et pratique, et échangez avec les responsables concernés.'),('Après l’audit','Consignez preuves objectives, responsable et échéance pour chaque point ouvert. Adaptez votre décision au risque et convenez d’un pilote ou d’un suivi si nécessaire.')],status=[('VÉRIFIÉ','Preuves suffisantes pour le produit et le périmètre convenus.'),('OUVERT','Preuves incomplètes ; convenir des actions et des conditions de libération.'),('CRITIQUE','Risque significatif non maîtrisé ; suspendre l’engagement concerné jusqu’à résolution.')],statushead='Trois états de décision',note='Ce guide ne remplace ni un audit de certification ni les exigences spécifiques au produit, légales ou réglementaires. Un seul point critique peut primer sur de nombreux constats positifs.',sections=['Capacité et données','Sous-traitance et communication','Maîtrise qualité et gouvernance','Traçabilité et faisabilité','Compétences et montée en charge'],labels=['POURQUOI CE RISQUE','PREUVES À DEMANDER','QUESTION OU TEST','QUAND SUSPENDRE'],worksheet='Grille de qualification fournisseur',worksub='À utiliser en visite ou en suivi. Notez la preuve ou l’action pour chaque signal et attribuez un état de décision.',fields='Fournisseur / site : ______________________    Produit / périmètre : ______________________',date='Date : ________________    Auditeur : ________________    Suivi : ___________________',col=['Signal','Preuve / action / responsable / échéance','État'],legend='V = Vérifié    O = Ouvert    C = Critique',decision='Décision :   □ Poursuivre dans le périmètre   □ Pilote conditionnel   □ Suspendre / clarifier',cta='Besoin d’un regard indépendant avant de vous engager ?',ctatext='LEANOVEX associe un appui indépendant sur site en Asie à 20 ans d’expérience industrielle, de la qualification des fournisseurs à l’amélioration opérationnelle. Échangeons sur votre périmètre, vos risques et les preuves nécessaires.',button='Échanger sur votre audit fournisseur',resources='Découvrir nos ressources pratiques',footer='Guide terrain de qualification fournisseur',short=['Délais','Données de production','Sous-traitance','Communication technique','Contrôles qualité','Pouvoir de décision','Traçabilité','Revue de faisabilité','Compétences / effectifs','Engagements de volume']),
'de':dict(title=['10 Warnsignale','bei der Auswahl','von Lieferanten in Thailand'],subtitle='Ein praxisnaher Leitfaden zur Lieferantenqualifizierung für Produktionsverantwortliche und Einkaufsteams',tag='PRAXISLEITFADEN  /  LIEFERANTENQUALIFIZIERUNG',cover='Prüfen Sie die Nachweise hinter den Zusagen, bevor Sie sich festlegen.',by='20 Jahre Industrieerfahrung • Unabhängige Unterstützung vor Ort in Asien',usage='So nutzen Sie diesen Leitfaden',intro='Diese zehn Signale sind Ansatzpunkte zur Überprüfung, kein Urteil über ein Land oder einen Lieferanten. Eine schwache Antwort kann auf geringe Prozessreife, Sprachbarrieren oder lückenhafte Unterlagen hindeuten. Entscheidend ist, ob der Lieferant die für Ihr Produkt relevanten Risiken nachweislich beherrscht.',steps=[('Vor dem Besuch','Definieren Sie kritische Produktanforderungen, erwartete Nachfrage, geltende regulatorische Vorgaben und Folgen eines Fehlers.'),('In der Fertigung','Wählen Sie tatsächliche Aufträge, Lose und Arbeitsgänge selbst aus. Vergleichen Sie Dokumente mit der Praxis und sprechen Sie mit den Verantwortlichen.'),('Nach dem Audit','Halten Sie objektive Nachweise, Verantwortliche und Fristen fest. Richten Sie die Entscheidung an den Risiken aus und vereinbaren Sie ggf. Pilot oder Nachprüfung.')],status=[('BESTÄTIGT','Ausreichende Nachweise für das Produkt und den vereinbarten Umfang.'),('OFFEN','Nachweise unvollständig; Maßnahmen und Freigabebedingungen vereinbaren.'),('KRITISCH','Wesentliches Risiko nicht beherrscht; betroffene Verpflichtung bis zur Klärung aussetzen.')],statushead='Drei Entscheidungszustände',note='Kein Zertifizierungsaudit und kein Ersatz für produktbezogene, gesetzliche oder regulatorische Anforderungen. Ein kritischer Punkt kann viele positive Feststellungen überwiegen.',sections=['Kapazität und Daten','Untervergabe und Kommunikation','Qualität und Verantwortung','Rückverfolgbarkeit und Machbarkeit','Personal und Hochlauf'],labels=['WARUM ES WICHTIG IST','NACHWEISE ANFORDERN','FRAGE ODER TEST','WANN AUSSETZEN'],worksheet='Arbeitsblatt Lieferantenqualifizierung',worksub='Für Besuch oder Nachprüfung: Nachweis oder nächste Maßnahme je Signal dokumentieren und Entscheidungszustand eintragen.',fields='Lieferant / Standort: ____________________    Produkt / Umfang: ______________________',date='Datum: ________________    Auditor: ________________    Nachprüfung: _________________',col=['Signal','Nachweis / Maßnahme / Verantwortlicher / Frist','Status'],legend='B = Bestätigt    O = Offen    K = Kritisch',decision='Entscheidung:   □ Im Umfang fortfahren   □ Bedingter Pilot   □ Aussetzen / klären',cta='Benötigen Sie eine unabhängige Einschätzung?',ctatext='LEANOVEX verbindet unabhängige Unterstützung vor Ort in Asien mit 20 Jahren Industrieerfahrung, von Lieferantenqualifizierung bis zur operativen Verbesserung. Besprechen Sie Umfang, Risiken und erforderliche Nachweise mit uns.',button='Lieferantenaudit besprechen',resources='Weitere praktische Ressourcen entdecken',footer='Praxisleitfaden Lieferantenqualifizierung',short=['Lieferzeiten','Produktionsdaten','Untervergabe','Technische Kommunikation','Qualitätskontrollen','Entscheidungsbefugnis','Rückverfolgbarkeit','Machbarkeitsprüfung','Qualifikation / Personal','Mengenverpflichtungen'])
}
flags={}
for line in (ROOT/'flags.txt').read_text().splitlines():
    if line in D: lang=line; flags[lang]=[]
    elif '|' in line and not line.startswith('#'): flags[lang].append(line.split('|')[1:])

def box(c,x,y,w,h,fill=BG,stroke=None,r=8):
    c.setFillColor(fill); c.setStrokeColor(stroke or fill); c.roundRect(x,H-y-h,w,h,r,fill=1,stroke=bool(stroke))
def p(c,s,x,y,w,size=12,lead=16,color=S,bold=False):
    style=ParagraphStyle('style',fontName='AB' if bold else 'A',fontSize=size,leading=lead,textColor=color)
    a=Paragraph(escape(s),style); _,h=a.wrap(w,1000); a.drawOn(c,x,H-y-h); return y+h
def line(c,x,y,x2,y2,col=L,width=0.7):
    c.setStrokeColor(col);c.setLineWidth(width);c.line(x,H-y,x2,H-y2)
def brand(c,x=42,y=28):
    c.drawImage(str(ROOT/'leanovex-symbol.png'),x,H-y-30,30,30,mask='auto')
    p(c,'LEANOVEX',x+36,y+1,160,15,16,N,True)
    p(c,'CONSULTING',x+37,y+17,160,7,8,G,True)
def footer(c,d,page):
    line(c,42,797,W-42,797)
    p(c,'LEANOVEX  /  '+d['footer'],42,806,440,8,10,G)
    p(c,f'{page:02d} / 08',W-88,806,50,8,10,G,True)
def header(c,d,title,page):
    brand(c); p(c,title,42,81,W-84,24,29,N,True);footer(c,d,page)
def cover(c,d):
    brand(c,48,46)
    box(c,48,133,W-96,380,N,r=14)
    p(c,d['tag'],73,160,W-146,9.5,12,white,True)
    y=203
    for s in d['title']:
        y=p(c,s,73,y,W-146,29,35,white,True)+8
    line(c,74,370,W-74,370,B,3)
    p(c,d['subtitle'],73,398,W-146,17,24,white)
    p(c,d['cover'],48,552,W-96,21,28,N,True)
    p(c,d['by'],48,661,W-96,11,16,G)
    p(c,'LEANOVEX.COM',48,773,W-96,10,12,B,True)
    c.showPage()
def how(c,d):
    header(c,d,d['usage'],2)
    y=p(c,d['intro'],42,124,W-84,12,17,S)+19
    for idx,(title,body) in enumerate(d['steps'],1):
        box(c,42,y,34,34,BLUEBG)
        p(c,f'{idx:02}',50,y+8,29,14,17,B,True)
        end=p(c,title,90,y,W-132,14,17,N,True)
        end=p(c,body,90,end+3,W-132,11.2,15,S)
        y=end+18
    y=p(c,d['statushead'],42,y+5,W-84,17,21,N,True)+8
    for i,(state,desc) in enumerate(d['status']):
        bg=[HexColor('#ecfdf5'),HexColor('#fffbeb'),HexColor('#fef2f2')][i]; fg=[HexColor('#166534'),HexColor('#92400e'),HexColor('#991b1b')][i]
        box(c,42,y,W-84,38,bg,r=5)
        p(c,state,53,y+10,95,9,11,fg,True)
        p(c,desc,151,y+8,W-206,10.2,13,S)
        y+=45
    end=p(c,d['note'],42,y+8,W-84,9.4,13,G)
    assert end<787,(d['usage'],end)
    c.showPage()
def flagcard(c,d,num,flag,y):
    title,*items=flag
    box(c,42,y,W-84,300,white,L,r=9)
    box(c,53,y+11,40,34,N,r=5)
    p(c,f'{num:02}',62,y+18,28,16,20,white,True)
    end=p(c,title,105,y+14,W-161,16,19,N,True)
    z=max(y+58,end+8)
    for idx,(label,body) in enumerate(zip(d['labels'],items)):
        if idx==3:
            yy=p(c,label,58,z+5,W-116,9.2,11,HexColor('#991b1b'),True)
            end=p(c,body,58,yy+3,W-116,12,16,S)
            # no box around last text to avoid interfering layering
        else:
            yy=p(c,label,58,z,W-116,9.2,11,B,True)
            end=p(c,body,58,yy+3,W-116,12,16,S)
        z=end+11
    assert z<y+298,(num,z,y)
def flagpage(c,d,rows,idx):
    header(c,d,d['sections'][idx],idx+3)
    flagcard(c,d,idx*2+1,rows[idx*2],128)
    flagcard(c,d,idx*2+2,rows[idx*2+1],443)
    c.showPage()
def work(c,d,lang):
    header(c,d,d['worksheet'],8)
    y=p(c,d['worksub'],42,118,W-84,10.8,14,S)+10
    y=p(c,d['fields'],42,y,W-84,9,12,S)+4
    y=p(c,d['date'],42,y,W-84,9,12,S)+12
    x=[42,207,W-88,W-42]
    box(c,42,y,W-84,27,N,r=3)
    for i in range(3):p(c,d['col'][i],x[i]+6,y+7,x[i+1]-x[i]-12,8.3,10,white,True)
    y+=27
    for i,short in enumerate(d['short'],1):
        box(c,42,y,W-84,26,BG if i%2 else white,r=0)
        p(c,f'{i:02}  {short}',48,y+7,153,9.2,11,N)
        line(c,213,y+19,W-95,y+19)
        for xx in x[1:-1]:line(c,xx,y,xx,y+26)
        line(c,42,y+26,W-42,y+26)
        y+=26
    y=p(c,d['legend'],42,y+7,W-84,8.7,11,G)+7
    # Use simple vector squares rather than relying on a checkbox Unicode glyph.
    y=p(c,d['decision'].replace('□','[ ]'),42,y,W-84,9.2,12,N,True)+13
    h=161
    box(c,42,y,W-84,h,N,r=8)
    z=p(c,d['cta'],56,y+13,W-112,15,18,white,True)+6
    z=p(c,d['ctatext'],56,z,W-112,10.2,14,white)+10
    btn_end=p(c,d['button'],56,z,W-112,11,14,white,True)
    c.linkURL(f'https://www.leanovex.com/{lang}/contact',(56,H-btn_end,W-56,H-z),relative=0)
    res_end=p(c,d['resources'],56,btn_end+8,W-112,10,13,HexColor('#bfdbfe'),True)
    c.linkURL(f'https://www.leanovex.com/{lang}/resources',(56,H-res_end,W-56,H-btn_end-8),relative=0)
    assert res_end<y+h and y+h<787,(lang,y,res_end)
    c.showPage()
for lang,d in D.items():
    filename='Supplier_Audit_Guide_Thailand'+('' if lang=='en' else '_'+lang.upper())+'.pdf'
    path=ROOT/filename
    c=canvas.Canvas(str(path),pagesize=A4,pageCompression=1)
    c.setTitle(' '.join(d['title'])); c.setAuthor('LEANOVEX Consulting'); c.setSubject(d['subtitle'])
    cover(c,d);how(c,d)
    for i in range(5):flagpage(c,d,flags[lang],i)
    work(c,d,lang);c.save()
    pdf=pdfium.PdfDocument(str(path))
    assert len(pdf)==8
    m=Image.new('RGB',(4*238,2*337),'#cbd5e1')
    for j,page in enumerate(pdf):
        img=page.render(scale=1.15).to_pil().convert('RGB')
        img.save(ROOT/f'{lang}-page-{j+1}.png')
        if j==0:
            img.thumbnail((600,850));img.save(ROOT/f'Supplier_Audit_Guide_Cover_{lang.upper()}.png',optimize=True)
        img.thumbnail((232,329));m.paste(img,((j%4)*238+3,(j//4)*337+4))
    m.save(ROOT/f'{lang}-montage.png')
    doc=PdfReader(str(path)); print(filename, len(doc.pages), len(doc.pages[0].extract_text()),[a.get_object()['/A']['/URI'] for a in doc.pages[7]['/Annots']])

