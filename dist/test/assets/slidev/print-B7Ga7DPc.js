import{C as e,S as t,T as n,V as r,_ as i,b as a,bt as o,gt as s,h as c,v as l,x as u,z as d}from"../modules/shiki-Ctd5NdJe.js";import{R as f,v as p}from"../index-DEOt8Kef.js";import{S as m}from"../modules/vue-aO1_aFA2.js";import{Y as h}from"./state-BM9VKkWf.js";import{t as g}from"./NoteDisplay-DcyncQW0.js";var _={id:`page-root`},v={class:`m-4`},y={class:`mb-10`},b={class:`text-4xl font-bold mt-2`},x={class:`opacity-50`},S={class:`text-lg`},C={class:`font-bold flex gap-2`},w={class:`opacity-50`},T={key:0,class:`border-main mb-8`},E=n({__name:`print`,setup(n){let{slides:E,total:D}=p();m(`
@page {
  size: A4;
  margin-top: 1.5cm;
  margin-bottom: 1cm;
}
* {
  -webkit-print-color-adjust: exact;
}
html,
html body,
html #app,
html #page-root {
  height: auto;
  overflow: auto !important;
}
`),f({title:`Notes - ${h.title}`});let O=i(()=>E.value.map(e=>e.meta?.slide).filter(e=>e!==void 0&&e.noteHTML!==``));return(n,i)=>(d(),u(`div`,_,[l(`div`,v,[l(`div`,y,[l(`h1`,b,o(s(h).title),1),l(`div`,x,o(new Date().toLocaleString()),1)]),(d(!0),u(c,null,r(O.value,(n,r)=>(d(),u(`div`,{key:r,class:`flex flex-col gap-4 break-inside-avoid-page`},[l(`div`,null,[l(`h2`,S,[l(`div`,C,[l(`div`,w,o(n?.no)+`/`+o(s(D)),1),t(` `+o(n?.title)+` `,1),i[0]||=l(`div`,{class:`flex-auto`},null,-1)])]),e(g,{"note-html":n.noteHTML,class:`max-w-full`},null,8,[`note-html`])]),r<O.value.length-1?(d(),u(`hr`,T)):a(`v-if`,!0)]))),128))])]))}});export{E as default};