-- Tour di esempio (contenuti inventati)
with t as (
  insert into public.tours (slug, museo, titolo, intro, pubblicato)
  values ('battaglia-del-solstizio', 'Museo Civico di Esempio', 'Battaglia del Solstizio',
          'Un percorso in sei tappe tra le sale principali. Segui i numeri, leggi la scheda di ogni opera e segna quelle che hai visto.', true)
  returning id
)
insert into public.tappe (tour_id, ordine, titolo, sala, durata_min, disegno, colori, descrizione, curiosita,
  credito_tipo, credito_autore, credito_opera, credito_editore, credito_anno, credito_pagina, credito_licenza, credito_nota)
select t.id, v.* from t, (values
 (1,'Il cortile d''ingresso','Piano terra · Cortile',5,'statua',array['#d9d2c5','#8c8273'],
  E'Il percorso parte dal cortile porticato, un tempo chiostro di un convento.\nGuarda le colonne: i capitelli sono tutti diversi, perché furono recuperati da edifici più antichi.',
  'Al centro del cortile c''era un pozzo che riforniva d''acqua l''intero quartiere.',null,null,null,null,null,null,null,null),
 (2,'Anfora a figure nere','Sala 2 · Archeologia',8,'vaso',array['#c2662d','#1c1410'],
  E'Le figure sono dipinte in nero sull''argilla arancione e i dettagli sono incisi con una punta sottile.\nLa scena sul lato principale mostra una corsa di carri. Gira intorno alla vetrina per vedere il retro.',
  'Vasi come questo erano premi nelle gare atletiche e contenevano olio d''oliva.',
  'Foto del museo','Archivio fotografico del museo',null,null,null,null,'CC BY 4.0',null),
 (3,'Ritratto di gentildonna','Sala 5 · Pittura del Cinquecento',10,'quadro',array['#2b3a2f','#c99a6b','#7a1f2b'],
  E'Una donna in abito rosso guarda verso di noi, con un libro aperto tra le mani.\nAvvicinati per osservare i gioielli: l''artista ha reso la luce sulle perle con piccoli tocchi di bianco.',
  'Il libro aperto indicava che la persona ritratta sapeva leggere, un segno di prestigio.',
  'Foto da libro','Mario Rossi','La pittura del Cinquecento in città','Edizioni Esempio','1998','112','Citazione (art. 70 L. 633/1941)','Riprodotta per illustrare la scheda, a uso didattico e senza scopo di lucro.'),
 (4,'Paesaggio con fiume','Sala 7 · Pittura del Seicento',8,'quadro',array['#6f93b4','#4d6b3c','#e6c98a'],
  E'Un fiume attraversa la pianura fino alle montagne all''orizzonte.\nNota come i colori diventano più chiari e azzurri in lontananza: è il modo in cui il pittore crea la profondità.',
  null,'Foto da libro','Giovanni Bianchi','Atlante dei paesaggi','Tipografia Esempio','1902','45','Pubblico dominio','Opera di oltre 70 anni dalla morte dell''autore.'),
 (5,'Testa in marmo','Sala 9 · Scultura',7,'statua',array['#eeeae2','#a39c90'],
  E'La testa faceva parte di una statua intera, di cui resta solo questo frammento.\nGira intorno al piedistallo: da ogni lato la luce cambia l''espressione del volto.',
  'Le statue antiche erano dipinte; in qualche punto si vedono ancora tracce di colore.',null,null,null,null,null,null,null,null),
 (6,'La sala delle maioliche','Sala 11 · Arti decorative',6,'vaso',array['#1f5fa8','#f4f1ea'],
  E'Piatti, vasi e albarelli da farmacia decorati in blu su fondo bianco.\nCerca il vaso con lo stemma: indica la famiglia che lo aveva ordinato.',
  'Gli albarelli avevano il nome del medicinale scritto sulla pancia.',null,null,null,null,null,null,null,null)
) as v(ordine,titolo,sala,durata_min,disegno,colori,descrizione,curiosita,credito_tipo,credito_autore,credito_opera,credito_editore,credito_anno,credito_pagina,credito_licenza,credito_nota);
