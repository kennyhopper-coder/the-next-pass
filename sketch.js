(() => {
  'use strict';
  const es = document.documentElement.lang.startsWith('es');
  const t = (en, spanish) => es ? spanish : en;
  const name = {
    rect: t('Rectangle', 'Rectángulo'), ellipse: t('Ellipse', 'Elipse'),
    line: t('Line', 'Línea'), text: t('Text', 'Texto')
  };
  const prompts = [
    t('Sketch three registration buttons and circle the two that do the same job.', 'Dibuja tres botones de registro y rodea los dos que cumplen la misma función.'),
    t('Lay out three columns. Label a role, its value, and where it applies.', 'Organiza tres columnas. Anota una función, su valor y dónde se aplica.'),
    t('Draw a field in four states. Label what happens when a required answer is missing.', 'Dibuja un campo en cuatro estados. Indica qué ocurre cuando falta una respuesta obligatoria.'),
    t('Sketch the form in both languages. Add a note where your tester hesitated.', 'Dibuja el formulario en ambos idiomas. Añade una nota donde la persona que lo probó tuvo dudas.')
  ];
  const ns = 'http://www.w3.org/2000/svg';
  const W = 640, H = 400;
  const clamp = (n, min, max) => Math.min(Math.max(n, min), max);
  function svg(tag, attrs = {}) {
    const node = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    return node;
  }
  function graphic(o) {
    const {x,y,w,h} = o;
    if (o.kind === 'text') {
      const node = svg('text', {x, y:y+18, fill:'#22241e','font-family':'Arial, sans-serif','font-size':18});
      node.textContent = o.label;
      return node;
    }
    const tag = o.kind === 'ellipse' ? 'ellipse' : o.kind;
    const attrs = tag === 'ellipse' ? {cx:x+w/2,cy:y+h/2,rx:w/2,ry:h/2}
      : tag === 'line' ? {x1:x,y1:y+h/2,x2:x+w,y2:y+h/2}
      : {x,y,width:w,height:h};
    return svg(tag, {...attrs,fill:'none',stroke:'#22241e','stroke-width':2});
  }

  document.querySelectorAll('.lesson-row').forEach((lesson, index) => {
    const editor = document.createElement('div');
    editor.className = 'sketch';
    editor.innerHTML = `<h4>${t('Sketchpad','Bloc de dibujo')}</h4><p class="hint">${prompts[index]}</p>
      <div class="tools"></div><svg class="board" viewBox="0 0 640 400" tabindex="0" role="group" aria-label="${t('Sketch canvas','Área de dibujo')}"></svg>
      <div class="inspector"><select aria-label="${t('Selected object','Objeto seleccionado')}"></select><input type="text" maxlength="70" aria-label="${t('Edit text','Editar texto')}" hidden></div>
      <p class="hint">${t('Add an object, then drag to move it. Drag the corner to resize shapes. With the canvas focused, use arrow keys to move or Shift + arrows to resize.', 'Añade un objeto y arrástralo para moverlo. Arrastra la esquina para cambiar su tamaño. Con el foco en el área de dibujo, usa las flechas para moverlo o Mayús + flechas para ajustar su tamaño.')}</p>
      <div class="actions"></div><p class="status" role="status"></p>`;
    lesson.querySelector('.exercise').after(editor);
    const board = editor.querySelector('.board'), picker = editor.querySelector('select');
    const field = editor.querySelector('input'), status = editor.querySelector('.status');
    const key = 'thenextpass.sketch.v1.' + lesson.id;
    let objects = [], selected = -1, history = [], drag = null;
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(saved)) objects = saved.filter(o => o && Object.hasOwn(name,o.kind) && [o.x,o.y,o.w,o.h].every(Number.isFinite) && typeof o.label === 'string');
    } catch {}
    const savedMessage = t('Saved on this device.', 'Guardado en este dispositivo.');
    function save() {
      try { localStorage.setItem(key,JSON.stringify(objects)); status.textContent = savedMessage; }
      catch { status.textContent = t('Device storage unavailable. Download your sketch to keep it.', 'El almacenamiento no está disponible. Descarga el dibujo para conservarlo.'); }
    }
    function remember() {
      history.push(JSON.stringify(objects));
      if (history.length > 60) history.shift();
    }
    function button(parent, label, action) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = label; b.addEventListener('click',action);
      editor.querySelector(parent).append(b); return b;
    }
    for (const kind of Object.keys(name)) button('.tools', '+ ' + name[kind], () => {
      remember();
      const offset = (objects.length % 8)*22;
      objects.push({kind,x:38+offset,y:35+offset,w:kind==='ellipse'?80:140,h:kind==='line'?12:kind==='text'?24:56,label:kind==='text'?name.text:''});
      selected = objects.length-1; render(); save();
      if (kind === 'text') {field.focus();field.select();} else board.focus({preventScroll:true});
    });
    const undo = button('.actions', t('Undo','Deshacer'), () => {
      if (!history.length) return;
      objects = JSON.parse(history.pop()); selected = -1; render(); save();
    });
    const remove = button('.actions', t('Delete object','Eliminar objeto'), () => {
      if (selected<0) return;
      remember(); objects.splice(selected,1); selected = -1; render(); save();
    });
    const download = button('.actions',t('Download SVG','Descargar SVG'), () => {
      const drawing = svg('svg',{xmlns:ns,viewBox:'0 0 640 400',width:W,height:H});
      drawing.append(svg('rect',{width:W,height:H,fill:'#fffef9'}),...objects.map(graphic));
      const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(drawing)],{type:'image/svg+xml'}));
      const link = document.createElement('a'); link.href=url; link.download='the-next-pass-'+lesson.id+'.svg';link.click();
      setTimeout(()=>URL.revokeObjectURL(url),10000);
    });
    function paint() {
      board.replaceChildren();
      objects.forEach((o,i) => {
        const group = svg('g',{'data-i':i,class:'item'});
        group.append(svg('rect',{x:o.x,y:o.y,width:o.w,height:o.h,fill:'transparent'}),graphic(o)); board.append(group);
      });
      const o = objects[selected];
      if (!o) return;
      board.append(svg('rect',{x:o.x-2,y:o.y-2,width:o.w+4,height:o.h+4,fill:'none',stroke:'#ad3826','stroke-dasharray':'5 4','pointer-events':'none'}));
      if(o.kind!=='text') board.append(svg('rect',{x:o.x+o.w-9,y:o.y+o.h-9,width:18,height:18,fill:'#ad3826',class:'handle'}));
    }
    function render() {
      paint();
      picker.replaceChildren(new Option(t('Select an object','Selecciona un objeto'),'-1'));
      objects.forEach((o,i)=>picker.add(new Option((i+1)+'. '+(o.kind==='text'?o.label:name[o.kind]),String(i))));
      picker.value=String(selected); picker.disabled=!objects.length;
      const o=objects[selected]; field.hidden=o?.kind!=='text';
      if(!field.hidden && field.value!==o.label) field.value=o.label;
      undo.disabled=!history.length; remove.disabled=!o; download.disabled=!objects.length;
    }
    picker.onchange=()=>{selected=Number(picker.value);render();board.focus({preventScroll:true});};
    field.onfocus=()=>{field.dataset.original=field.value;};
    field.oninput=()=>{
      const o=objects[selected]; if(!o) return;
      if(field.dataset.original!==undefined){remember();delete field.dataset.original;}
      o.label=field.value;
      o.w=Math.min(W,Math.max(24,Math.ceil(measure.measureText(o.label).width)+4));o.x=Math.min(o.x,W-o.w);
      render(); save();
    };
    const measure=document.createElement('canvas').getContext('2d');measure.font='18px Arial';
    function adjust(o,x,y,resize) {
      if(resize){o.w=clamp(x,18,W-o.x);if(o.kind!=='line')o.h=clamp(y,18,H-o.y);}
      else {o.x=clamp(x,0,W-o.w);o.y=clamp(y,0,H-o.h);}
    }
    function position(e) {
      const p = new DOMPoint(e.clientX,e.clientY).matrixTransform(board.getScreenCTM().inverse());
      return {x:p.x,y:p.y};
    }
    board.onpointerdown=e=>{
      if(e.button!==0 || drag) return;
      const resize=e.target.classList.contains('handle');
      if(!resize) selected=Number(e.target.closest('[data-i]')?.dataset.i ?? -1);
      const o=objects[selected]; render(); board.focus({preventScroll:true});
      if(!o)return;
      board.setPointerCapture(e.pointerId);drag={id:e.pointerId,start:position(e),original:{...o},resize,changed:false};
    };
    board.onpointermove=e=>{
      if(!drag || drag.id!==e.pointerId)return;
      const p=position(e),dx=p.x-drag.start.x,dy=p.y-drag.start.y;
      if(!drag.changed && Math.abs(dx)+Math.abs(dy)<2)return;
      if(!drag.changed){remember();drag.changed=true;}
      const o=drag.original;
      adjust(objects[selected],(drag.resize?o.w:o.x)+dx,(drag.resize?o.h:o.y)+dy,drag.resize);paint();
    };
    board.onlostpointercapture=()=>{if(drag?.changed)save();drag=null;render();};
    board.onkeydown=e=>{
      const o=objects[selected];
      const delta={ArrowUp:[0,-4],ArrowDown:[0,4],ArrowLeft:[-4,0],ArrowRight:[4,0]}[e.key];
      if(!o||!delta||e.altKey||e.metaKey||e.ctrlKey)return;
      e.preventDefault();const resize=e.shiftKey && o.kind!=='text'; remember();
      adjust(o,(resize?o.w:o.x)+delta[0],(resize?o.h:o.y)+delta[1],resize); render();save();
    };
    render();
    status.textContent=objects.length?savedMessage:t('Sketches stay in this browser.', 'Los dibujos se guardan en este navegador.');
  });
})();
