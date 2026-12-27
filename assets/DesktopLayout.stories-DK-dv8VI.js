import{j as t,P as x,r as S}from"./iframe-B6zgwpuW.js";import{m as T}from"./mock-sidebar-data-BfMJ11dv.js";import"./index-Bqz3ekdC.js";import"./api-context-D4UO7e98.js";import{S as g}from"./SidebarContent-C7RYFoCA.js";import"./themeStore-BwPW6LYc.js";import{D as m}from"./DesktopLayout-BX8X6Oc1.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Dt3wO6YL.js";import"./createLucideIcon-fzpnq07e.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-B9Q1L206.js";import"./dropdown-menu-xceV84YP.js";import"./index-BvB8C-VB.js";import"./index-DLD7D8wm.js";import"./index-B5NWlFeY.js";import"./index-DN4h4xe9.js";import"./index-BLP97Nub.js";import"./index-C0HTS9K3.js";import"./chevron-right-4Dud42ew.js";import"./editable-chat-list-tfFnjOnV.js";import"./button-BoeKpzUT.js";import"./index-BP1BFjtu.js";import"./dialog-D_ORN2Ie.js";import"./index-ereUSca2.js";import"./x-CWg-hwaz.js";import"./content-locale-Dtdt8-Ut.js";import"./plus-C--P2FWK.js";import"./log-out-D1YDT-OR.js";import"./chevron-down-UG6a9M75.js";import"./settings-C47nQEel.js";import"./circle-check-DWt1EYJf.js";import"./clock-BaARdGhS.js";import"./middleware-3xuusGPK.js";import"./chevron-left-DB0Aur6M.js";const{expect:c,fn:n,within:h}=__STORYBOOK_MODULE_TEST__,rt={title:"Shells/desktop/DesktopLayout",component:m,parameters:{layout:"fullscreen"},args:{sidebar:t.jsx(g,{...T}),sidebarOpen:!0,onToggleSidebar:n(),onBack:n(),onForward:n(),children:null},render:function(e){const[d,l]=S.useState(e.sidebarOpen);return t.jsx(m,{...e,sidebarOpen:d,onToggleSidebar:()=>l(u=>!u),children:t.jsx("div",{className:"p-8 text-sm text-muted-foreground",children:"本文"})})}},o={args:{title:"Attention機構の直感的な理解"}},i={args:{sidebarOpen:!1}},a={decorators:[r=>t.jsx(x,{dir:"rtl",children:t.jsx("div",{dir:"rtl",children:t.jsx(r,{})})})]},p="Transformer の Self-Attention で、Query・Key・Value の行列をどう計算し、スケーリングとソフトマックスを経て出力を得るかを、具体的な数値の例で一つずつ確かめたい",s={args:{title:p},decorators:[r=>t.jsx("div",{className:"w-[720px]",children:t.jsx(r,{})})],play:async({canvasElement:r})=>{const e=h(r).getByText(p);await c(e.scrollWidth).toBeGreaterThan(e.clientWidth),await c(e).toHaveAttribute("title",p)}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Attention機構の直感的な理解'
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    sidebarOpen: false
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <DirectionProvider dir="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>]
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: LONG_TITLE
  },
  decorators: [Story => <div className="w-[720px]">
        <Story />
      </div>],
  play: async ({
    canvasElement
  }) => {
    const title = within(canvasElement).getByText(LONG_TITLE);
    await expect(title.scrollWidth).toBeGreaterThan(title.clientWidth);
    await expect(title).toHaveAttribute('title', LONG_TITLE);
  }
}`,...s.parameters?.docs?.source}}};const et=["SidebarOpen","SidebarClosed","RightToLeft","LongTitle"];export{s as LongTitle,a as RightToLeft,i as SidebarClosed,o as SidebarOpen,et as __namedExportsOrder,rt as default};
