// Vendored lit-element 2.4.0 + lit-html 1.4.1 (BSD-3-Clause), bundled with esbuild.
// Served locally so the cards work without access to a public CDN.
// Regenerate with scripts/bundle-lit.sh - do not edit by hand.
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var Q=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var P=(r,e,t=null)=>{for(;e!==t;){let s=e.nextSibling;r.removeChild(e),e=s}};/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var h=`{{lit-${String(Math.random()).slice(2)}}}`,Y=`<!--${h}-->`,ue=new RegExp(`${h}|${Y}`),k="$lit$",T=class{constructor(e,t){this.parts=[],this.element=t;let s=[],n=[],i=document.createTreeWalker(t.content,133,null,!1),a=0,o=-1,c=0,{strings:d,values:{length:u}}=e;for(;c<u;){let l=i.nextNode();if(l===null){i.currentNode=n.pop();continue}if(o++,l.nodeType===1){if(l.hasAttributes()){let f=l.attributes,{length:H}=f,w=0;for(let m=0;m<H;m++)he(f[m].name,k)&&w++;for(;w-- >0;){let m=d[c],E=$.exec(m)[2],A=E.toLowerCase()+k,b=l.getAttribute(A);l.removeAttribute(A);let _=b.split(ue);this.parts.push({type:"attribute",index:o,name:E,strings:_}),c+=_.length-1}}l.tagName==="TEMPLATE"&&(n.push(l),i.currentNode=l.content)}else if(l.nodeType===3){let f=l.data;if(f.indexOf(h)>=0){let H=l.parentNode,w=f.split(ue),m=w.length-1;for(let E=0;E<m;E++){let A,b=w[E];if(b==="")A=y();else{let _=$.exec(b);_!==null&&he(_[2],k)&&(b=b.slice(0,_.index)+_[1]+_[2].slice(0,-k.length)+_[3]),A=document.createTextNode(b)}H.insertBefore(A,l),this.parts.push({type:"node",index:++o})}w[m]===""?(H.insertBefore(y(),l),s.push(l)):l.data=w[m],c+=m}}else if(l.nodeType===8)if(l.data===h){let f=l.parentNode;(l.previousSibling===null||o===a)&&(o++,f.insertBefore(y(),l)),a=o,this.parts.push({type:"node",index:o}),l.nextSibling===null?l.data="":(s.push(l),o--),c++}else{let f=-1;for(;(f=l.data.indexOf(h,f+1))!==-1;)this.parts.push({type:"node",index:-1}),c++}}for(let l of s)l.parentNode.removeChild(l)}},he=(r,e)=>{let t=r.length-e.length;return t>=0&&r.slice(t)===e},V=r=>r.index!==-1,y=()=>document.createComment(""),$=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var X=133;function Z(r,e){let{element:{content:t},parts:s}=r,n=document.createTreeWalker(t,X,null,!1),i=I(s),a=s[i],o=-1,c=0,d=[],u=null;for(;n.nextNode();){o++;let l=n.currentNode;for(l.previousSibling===u&&(u=null),e.has(l)&&(d.push(l),u===null&&(u=l)),u!==null&&c++;a!==void 0&&a.index===o;)a.index=u!==null?-1:a.index-c,i=I(s,i),a=s[i]}d.forEach(l=>l.parentNode.removeChild(l))}var Ce=r=>{let e=r.nodeType===11?0:1,t=document.createTreeWalker(r,X,null,!1);for(;t.nextNode();)e++;return e},I=(r,e=-1)=>{for(let t=e+1;t<r.length;t++){let s=r[t];if(V(s))return t}return-1};function fe(r,e,t=null){let{element:{content:s},parts:n}=r;if(t==null){s.appendChild(e);return}let i=document.createTreeWalker(s,X,null,!1),a=I(n),o=0,c=-1;for(;i.nextNode();)for(c++,i.currentNode===t&&(o=Ce(e),t.parentNode.insertBefore(e,t));a!==-1&&n[a].index===c;){if(o>0){for(;a!==-1;)n[a].index+=o,a=I(n,a);return}a=I(n,a)}}/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var Ne=new WeakMap;var v=r=>typeof r=="function"&&Ne.has(r);/**
 * @license
 * Copyright (c) 2018 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var p={},B={};/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var S=class{constructor(e,t,s){this.__parts=[],this.template=e,this.processor=t,this.options=s}update(e){let t=0;for(let s of this.__parts)s!==void 0&&s.setValue(e[t]),t++;for(let s of this.__parts)s!==void 0&&s.commit()}_clone(){let e=Q?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),t=[],s=this.template.parts,n=document.createTreeWalker(e,133,null,!1),i=0,a=0,o,c=n.nextNode();for(;i<s.length;){if(o=s[i],!V(o)){this.__parts.push(void 0),i++;continue}for(;a<o.index;)a++,c.nodeName==="TEMPLATE"&&(t.push(c),n.currentNode=c.content),(c=n.nextNode())===null&&(n.currentNode=t.pop(),c=n.nextNode());if(o.type==="node"){let d=this.processor.handleTextExpression(this.options);d.insertAfterNode(c.previousSibling),this.__parts.push(d)}else this.__parts.push(...this.processor.handleAttributeExpressions(c,o.name,o.strings,this.options));i++}return Q&&(document.adoptNode(e),customElements.upgrade(e)),e}};/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var me=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:r=>r}),Ae=` ${h} `,g=class{constructor(e,t,s,n){this.strings=e,this.values=t,this.type=s,this.processor=n}getHTML(){let e=this.strings.length-1,t="",s=!1;for(let n=0;n<e;n++){let i=this.strings[n],a=i.lastIndexOf("<!--");s=(a>-1||s)&&i.indexOf("-->",a+1)===-1;let o=$.exec(i);o===null?t+=i+(s?Ae:Y):t+=i.substr(0,o.index)+o[1]+o[2]+k+o[3]+h}return t+=this.strings[e],t}getTemplateElement(){let e=document.createElement("template"),t=this.getHTML();return me!==void 0&&(t=me.createHTML(t)),e.innerHTML=t,e}};/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var J=r=>r===null||!(typeof r=="object"||typeof r=="function"),z=r=>Array.isArray(r)||!!(r&&r[Symbol.iterator]),R=class{constructor(e,t,s){this.dirty=!0,this.element=e,this.name=t,this.strings=s,this.parts=[];for(let n=0;n<s.length-1;n++)this.parts[n]=this._createPart()}_createPart(){return new U(this)}_getValue(){let e=this.strings,t=e.length-1,s=this.parts;if(t===1&&e[0]===""&&e[1]===""){let i=s[0].value;if(typeof i=="symbol")return String(i);if(typeof i=="string"||!z(i))return i}let n="";for(let i=0;i<t;i++){n+=e[i];let a=s[i];if(a!==void 0){let o=a.value;if(J(o)||!z(o))n+=typeof o=="string"?o:String(o);else for(let c of o)n+=typeof c=="string"?c:String(c)}}return n+=e[t],n}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},U=class{constructor(e){this.value=void 0,this.committer=e}setValue(e){e!==p&&(!J(e)||e!==this.value)&&(this.value=e,v(e)||(this.committer.dirty=!0))}commit(){for(;v(this.value);){let e=this.value;this.value=p,e(this)}this.value!==p&&this.committer.commit()}},C=class r{constructor(e){this.value=void 0,this.__pendingValue=void 0,this.options=e}appendInto(e){this.startNode=e.appendChild(y()),this.endNode=e.appendChild(y())}insertAfterNode(e){this.startNode=e,this.endNode=e.nextSibling}appendIntoPart(e){e.__insert(this.startNode=y()),e.__insert(this.endNode=y())}insertAfterPart(e){e.__insert(this.startNode=y()),this.endNode=e.endNode,e.endNode=this.startNode}setValue(e){this.__pendingValue=e}commit(){if(this.startNode.parentNode===null)return;for(;v(this.__pendingValue);){let t=this.__pendingValue;this.__pendingValue=p,t(this)}let e=this.__pendingValue;e!==p&&(J(e)?e!==this.value&&this.__commitText(e):e instanceof g?this.__commitTemplateResult(e):e instanceof Node?this.__commitNode(e):z(e)?this.__commitIterable(e):e===B?(this.value=B,this.clear()):this.__commitText(e))}__insert(e){this.endNode.parentNode.insertBefore(e,this.endNode)}__commitNode(e){this.value!==e&&(this.clear(),this.__insert(e),this.value=e)}__commitText(e){let t=this.startNode.nextSibling;e=e??"";let s=typeof e=="string"?e:String(e);t===this.endNode.previousSibling&&t.nodeType===3?t.data=s:this.__commitNode(document.createTextNode(s)),this.value=e}__commitTemplateResult(e){let t=this.options.templateFactory(e);if(this.value instanceof S&&this.value.template===t)this.value.update(e.values);else{let s=new S(t,e.processor,this.options),n=s._clone();s.update(e.values),this.__commitNode(n),this.value=s}}__commitIterable(e){Array.isArray(this.value)||(this.value=[],this.clear());let t=this.value,s=0,n;for(let i of e)n=t[s],n===void 0&&(n=new r(this.options),t.push(n),s===0?n.appendIntoPart(this):n.insertAfterPart(t[s-1])),n.setValue(i),n.commit(),s++;s<t.length&&(t.length=s,this.clear(n&&n.endNode))}clear(e=this.startNode){P(this.startNode.parentNode,e.nextSibling,this.endNode)}},M=class{constructor(e,t,s){if(this.value=void 0,this.__pendingValue=void 0,s.length!==2||s[0]!==""||s[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=e,this.name=t,this.strings=s}setValue(e){this.__pendingValue=e}commit(){for(;v(this.__pendingValue);){let t=this.__pendingValue;this.__pendingValue=p,t(this)}if(this.__pendingValue===p)return;let e=!!this.__pendingValue;this.value!==e&&(e?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=e),this.__pendingValue=p}},O=class extends R{constructor(e,t,s){super(e,t,s),this.single=s.length===2&&s[0]===""&&s[1]===""}_createPart(){return new W(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},W=class extends U{},ye=!1;(()=>{try{let r={get capture(){return ye=!0,!1}};window.addEventListener("test",r,r),window.removeEventListener("test",r,r)}catch{}})();var q=class{constructor(e,t,s){this.value=void 0,this.__pendingValue=void 0,this.element=e,this.eventName=t,this.eventContext=s,this.__boundHandleEvent=n=>this.handleEvent(n)}setValue(e){this.__pendingValue=e}commit(){for(;v(this.__pendingValue);){let i=this.__pendingValue;this.__pendingValue=p,i(this)}if(this.__pendingValue===p)return;let e=this.__pendingValue,t=this.value,s=e==null||t!=null&&(e.capture!==t.capture||e.once!==t.once||e.passive!==t.passive),n=e!=null&&(t==null||s);s&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),n&&(this.__options=ke(e),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=e,this.__pendingValue=p}handleEvent(e){typeof this.value=="function"?this.value.call(this.eventContext||this.element,e):this.value.handleEvent(e)}},ke=r=>r&&(ye?{capture:r.capture,passive:r.passive,once:r.once}:r.capture);/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */function ee(r){let e=N.get(r.type);e===void 0&&(e={stringsArray:new WeakMap,keyString:new Map},N.set(r.type,e));let t=e.stringsArray.get(r.strings);if(t!==void 0)return t;let s=r.strings.join(h);return t=e.keyString.get(s),t===void 0&&(t=new T(r,r.getTemplateElement()),e.keyString.set(s,t)),e.stringsArray.set(r.strings,t),t}var N=new Map;/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var x=new WeakMap,te=(r,e,t)=>{let s=x.get(e);s===void 0&&(P(e,e.firstChild),x.set(e,s=new C(Object.assign({templateFactory:ee},t))),s.appendInto(e)),s.setValue(r),s.commit()};/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var D=class{handleAttributeExpressions(e,t,s,n){let i=t[0];return i==="."?new O(e,t.slice(1),s).parts:i==="@"?[new q(e,t.slice(1),n.eventContext)]:i==="?"?[new M(e,t.slice(1),s)]:new R(e,t,s).parts}handleTextExpression(e){return new C(e)}},se=new D;/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var re=(r,...e)=>new g(r,e,"html",se);/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var ge=(r,e)=>`${r}--${e}`,G=!0;typeof window.ShadyCSS>"u"?G=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),G=!1);var Ve=r=>e=>{let t=ge(e.type,r),s=N.get(t);s===void 0&&(s={stringsArray:new WeakMap,keyString:new Map},N.set(t,s));let n=s.stringsArray.get(e.strings);if(n!==void 0)return n;let i=e.strings.join(h);if(n=s.keyString.get(i),n===void 0){let a=e.getTemplateElement();G&&window.ShadyCSS.prepareTemplateDom(a,r),n=new T(e,a),s.keyString.set(i,n)}return s.stringsArray.set(e.strings,n),n},Ie=["html","svg"],Ue=r=>{Ie.forEach(e=>{let t=N.get(ge(e,r));t!==void 0&&t.keyString.forEach(s=>{let{element:{content:n}}=s,i=new Set;Array.from(n.querySelectorAll("style")).forEach(a=>{i.add(a)}),Z(s,i)})})},Se=new Set,Me=(r,e,t)=>{Se.add(r);let s=t?t.element:document.createElement("template"),n=e.querySelectorAll("style"),{length:i}=n;if(i===0){window.ShadyCSS.prepareTemplateStyles(s,r);return}let a=document.createElement("style");for(let d=0;d<i;d++){let u=n[d];u.parentNode.removeChild(u),a.textContent+=u.textContent}Ue(r);let o=s.content;t?fe(t,a,o.firstChild):o.insertBefore(a,o.firstChild),window.ShadyCSS.prepareTemplateStyles(s,r);let c=o.querySelector("style");if(window.ShadyCSS.nativeShadow&&c!==null)e.insertBefore(c.cloneNode(!0),e.firstChild);else if(t){o.insertBefore(a,o.firstChild);let d=new Set;d.add(a),Z(t,d)}},xe=(r,e,t)=>{if(!t||typeof t!="object"||!t.scopeName)throw new Error("The `scopeName` option is required.");let s=t.scopeName,n=x.has(e),i=G&&e.nodeType===11&&!!e.host,a=i&&!Se.has(s),o=a?document.createDocumentFragment():e;if(te(r,o,Object.assign({templateFactory:Ve(s)},t)),a){let c=x.get(o);x.delete(o);let d=c.value instanceof S?c.value.template:void 0;Me(s,o,d),P(e,e.firstChild),e.appendChild(o),x.set(e,c)}!n&&i&&window.ShadyCSS.styleElement(e.host)};/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var we;window.JSCompiler_renameProperty=(r,e)=>r;var ce={toAttribute(r,e){switch(e){case Boolean:return r?"":null;case Object:case Array:return r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){switch(e){case Boolean:return r!==null;case Number:return r===null?null:Number(r);case Object:case Array:return JSON.parse(r)}return r}},be=(r,e)=>e!==r&&(e===e||r===r),ne={attribute:!0,type:String,converter:ce,reflect:!1,hasChanged:be},ie=1,oe=4,ae=8,le=16,de="finalized",L=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let e=[];return this._classProperties.forEach((t,s)=>{let n=this._attributeNameForProperty(s,t);n!==void 0&&(this._attributeToPropertyMap.set(n,s),e.push(n))}),e}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let e=Object.getPrototypeOf(this)._classProperties;e!==void 0&&e.forEach((t,s)=>this._classProperties.set(s,t))}}static createProperty(e,t=ne){if(this._ensureClassProperties(),this._classProperties.set(e,t),t.noAccessor||this.prototype.hasOwnProperty(e))return;let s=typeof e=="symbol"?Symbol():`__${e}`,n=this.getPropertyDescriptor(e,s,t);n!==void 0&&Object.defineProperty(this.prototype,e,n)}static getPropertyDescriptor(e,t,s){return{get(){return this[t]},set(n){let i=this[e];this[t]=n,this.requestUpdateInternal(e,i,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this._classProperties&&this._classProperties.get(e)||ne}static finalize(){let e=Object.getPrototypeOf(this);if(e.hasOwnProperty(de)||e.finalize(),this[de]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let t=this.properties,s=[...Object.getOwnPropertyNames(t),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(t):[]];for(let n of s)this.createProperty(n,t[n])}}static _attributeNameForProperty(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}static _valueHasChanged(e,t,s=be){return s(e,t)}static _propertyValueFromAttribute(e,t){let s=t.type,n=t.converter||ce,i=typeof n=="function"?n:n.fromAttribute;return i?i(e,s):e}static _propertyValueToAttribute(e,t){if(t.reflect===void 0)return;let s=t.type,n=t.converter;return(n&&n.toAttribute||ce.toAttribute)(e,s)}initialize(){this._updateState=0,this._updatePromise=new Promise(e=>this._enableUpdatingResolver=e),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((e,t)=>{if(this.hasOwnProperty(t)){let s=this[t];delete this[t],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(t,s)}})}_applyInstanceProperties(){this._instanceProperties.forEach((e,t)=>this[t]=e),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(e,t,s){t!==s&&this._attributeToProperty(e,s)}_propertyToAttribute(e,t,s=ne){let n=this.constructor,i=n._attributeNameForProperty(e,s);if(i!==void 0){let a=n._propertyValueToAttribute(t,s);if(a===void 0)return;this._updateState=this._updateState|ae,a==null?this.removeAttribute(i):this.setAttribute(i,a),this._updateState=this._updateState&~ae}}_attributeToProperty(e,t){if(this._updateState&ae)return;let s=this.constructor,n=s._attributeToPropertyMap.get(e);if(n!==void 0){let i=s.getPropertyOptions(n);this._updateState=this._updateState|le,this[n]=s._propertyValueFromAttribute(t,i),this._updateState=this._updateState&~le}}requestUpdateInternal(e,t,s){let n=!0;if(e!==void 0){let i=this.constructor;s=s||i.getPropertyOptions(e),i._valueHasChanged(this[e],t,s.hasChanged)?(this._changedProperties.has(e)||this._changedProperties.set(e,t),s.reflect===!0&&!(this._updateState&le)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(e,s))):n=!1}!this._hasRequestedUpdate&&n&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(e,t){return this.requestUpdateInternal(e,t),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|oe;try{await this._updatePromise}catch{}let e=this.performUpdate();return e!=null&&await e,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&oe}get hasUpdated(){return this._updateState&ie}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let e=!1,t=this._changedProperties;try{e=this.shouldUpdate(t),e?this.update(t):this._markUpdated()}catch(s){throw e=!1,this._markUpdated(),s}e&&(this._updateState&ie||(this._updateState=this._updateState|ie,this.firstUpdated(t)),this.updated(t))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~oe}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this._updatePromise}shouldUpdate(e){return!0}update(e){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((t,s)=>this._propertyToAttribute(s,this[s],t)),this._reflectingProperties=void 0),this._markUpdated()}updated(e){}firstUpdated(e){}};we=de;L[we]=!0;/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */var Pe=Element.prototype,Ut=Pe.msMatchesSelector||Pe.webkitMatchesSelector;/**
@license
Copyright (c) 2019 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at
http://polymer.github.io/LICENSE.txt The complete set of authors may be found at
http://polymer.github.io/AUTHORS.txt The complete set of contributors may be
found at http://polymer.github.io/CONTRIBUTORS.txt Code distributed by Google as
part of the polymer project is also subject to an additional IP rights grant
found at http://polymer.github.io/PATENTS.txt
*/var K=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,pe=Symbol(),F=class{constructor(e,t){if(t!==pe)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e}get styleSheet(){return this._styleSheet===void 0&&(K?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Te=r=>new F(String(r),pe),Oe=r=>{if(r instanceof F)return r.cssText;if(typeof r=="number")return r;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${r}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},qe=(r,...e)=>{let t=e.reduce((s,n,i)=>s+Oe(n)+r[i+1],r[0]);return new F(t,pe)};/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */(window.litElementVersions||(window.litElementVersions=[])).push("2.4.0");var ve={},j=class extends L{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let e=this.getStyles();if(Array.isArray(e)){let t=(i,a)=>i.reduceRight((o,c)=>Array.isArray(c)?t(c,o):(o.add(c),o),a),s=t(e,new Set),n=[];s.forEach(i=>n.unshift(i)),this._styles=n}else this._styles=e===void 0?[]:[e];this._styles=this._styles.map(t=>{if(t instanceof CSSStyleSheet&&!K){let s=Array.prototype.slice.call(t.cssRules).reduce((n,i)=>n+i.cssText,"");return Te(s)}return t})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow({mode:"open"})}adoptStyles(){let e=this.constructor._styles;e.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(e.map(t=>t.cssText),this.localName):K?this.renderRoot.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(e){let t=this.render();super.update(e),t!==ve&&this.constructor.render(t,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(s=>{let n=document.createElement("style");n.textContent=s.cssText,this.renderRoot.appendChild(n)}))}render(){return ve}};j.finalized=!0;j.render=xe;export{j as LitElement,qe as css,re as html};
