/*!
 * Lazy Load - JavaScript plugin for lazy loading images
 *
 * Copyright (c) 2007-2019 Mika Tuupola
 *
 * Licensed under the MIT license:
 *   http://www.opensource.org/licenses/mit-license.php
 *
 * Project home:
 *   https://appelsiini.net/projects/lazyload
 *
 * Version: 2.0.0-rc.2
 *
 */
!function(t,e){"object"==typeof exports?module.exports=e(t):"function"==typeof define&&define.amd?define([],e):t.LazyLoad=e(t)}("undefined"!=typeof global?global:this.window||this.global,function(t){"use strict";"function"==typeof define&&define.amd&&(t=window);const e={src:"data-src",srcset:"data-srcset",selector:".lazyload",root:null,rootMargin:"0px",threshold:0},r=function(){let t={},e=!1,o=0,s=arguments.length;"[object Boolean]"===Object.prototype.toString.call(arguments[0])&&(e=arguments[0],o++);let i=function(o){for(let s in o)Object.prototype.hasOwnProperty.call(o,s)&&(e&&"[object Object]"===Object.prototype.toString.call(o[s])?t[s]=r(!0,t[s],o[s]):t[s]=o[s])};for(;o<s;o++){i(arguments[o])}return t};function o(t,o){this.settings=r(e,o||{}),this.images=t||document.querySelectorAll(this.settings.selector),this.observer=null,this.init()}if(o.prototype={init:function(){if(!t.IntersectionObserver)return void this.loadImages();let e=this,r={root:this.settings.root,rootMargin:this.settings.rootMargin,threshold:[this.settings.threshold]};this.observer=new IntersectionObserver(function(t){Array.prototype.forEach.call(t,function(t){if(t.isIntersecting&&!t.target.loaded){t.target.loaded=!0,e.observer.unobserve(t.target);let r=t.target.getAttribute(e.settings.src),o=t.target.getAttribute(e.settings.srcset);"img"===t.target.tagName.toLowerCase()?(r&&(t.target.src=r),o&&(t.target.srcset=o)):"iframe"===t.target.tagName.toLowerCase()?t.target.src=r:t.target.style.backgroundImage="url("+r+")"}})},r),Array.prototype.forEach.call(this.images,function(t){e.observer.observe(t)})},loadAndDestroy:function(){this.settings&&(this.loadImages(),this.destroy())},loadImages:function(){if(!this.settings)return;let t=this;Array.prototype.forEach.call(this.images,function(e){if(!e.loaded){e.loaded=!0;let r=e.getAttribute(t.settings.src),o=e.getAttribute(t.settings.srcset);"img"===e.tagName.toLowerCase()?(r&&(e.src=r),o&&(e.srcset=o)):"iframe"===e.tagName.toLowerCase()?e.src=r:e.style.backgroundImage="url('"+r+"')"}})},destroy:function(){this.settings&&(this.observer.disconnect(),this.settings=null)}},t.lazyload=function(t,e){return new o(t,e)},t.jQuery){const e=t.jQuery;e.fn.lazyload=function(t){return(t=t||{}).attribute=t.attribute||"data-src",new o(e.makeArray(this),t),this}}return o});

(function(win){
  win.elementInViewport = function (el,who) {
    who = who||window;
    var top = el.offsetTop;
    var left = el.offsetLeft;
    var width = el.offsetWidth;
    var height = el.offsetHeight;

    while(el.offsetParent) {
      el = el.offsetParent;
      top += el.offsetTop;
      left += el.offsetLeft;
    }

    return (
      top >= who.pageYOffset &&
      left >= who.pageXOffset &&
      (top + height) <= (who.pageYOffset + who.innerHeight) &&
      (left + width) <= (who.pageXOffset + who.innerWidth)
    );
  };

  function isVisible(elem) {
    if (!(elem instanceof Element)) throw Error('DomUtil: elem is not an element.');
    const style = getComputedStyle(elem);
    if (style.display === 'none') return false;
    if (style.visibility !== 'visible') return false;
    if (style.opacity < 0.1) return false;
    if (elem.offsetWidth + elem.offsetHeight + elem.getBoundingClientRect().height +
        elem.getBoundingClientRect().width === 0) {
        return false;
    }
    const elemCenter   = {
        x: elem.getBoundingClientRect().left + elem.offsetWidth / 2,
        y: elem.getBoundingClientRect().top + elem.offsetHeight / 2
    };
    if (elemCenter.x < 0) return false;
    if (elemCenter.x > (document.documentElement.clientWidth || window.innerWidth)) return false;
    if (elemCenter.y < 0) return false;
    if (elemCenter.y > (document.documentElement.clientHeight || window.innerHeight)) return false;
    let pointContainer = document.elementFromPoint(elemCenter.x, elemCenter.y);
    do {
        if (pointContainer === elem) return true;
    } while (pointContainer = pointContainer.parentNode);
    return false;
}

  var srcnode= ["IMG","IFRAME","VIDEO","AUDIO"];
  var key_main="[data-src]";
  function handler(){
    // var who = this;
    // document.querySelectorAll('[data-src]').forEach(function(v){
       
    //     if( elementInViewport(v,who)){
    //         console.log(v);
     
    //       var src = v.getAttribute("data-src");
    //       v.removeAttribute("data-src");
    //       var node  = v.nodeName;

    //       if(srcnode.includes(node)){
    //          v.src = src; 
    //       }else{
    //          v.style.backgroundImage = `url(${src})`;
    //       }
    //     }
    // });

    DomWatcher(this.querySelectorAll(key_main));
  }

  function domchange(f){
    // Select the node that will be observed for mutations
    const targetNode = document.body;

    // Options for the observer (which mutations to observe)
    const config = { attributes: true, childList: true, subtree: true };

    // Callback function to execute when mutations are observed
    const callback = (mutationList, observer) => {
      for (const mutation of mutationList) {
        if (mutation.type === 'childList') {
          // console.log('A child node has been added or removed.');
          // f();
        } else if (mutation.type === 'attributes') {
          // console.log(`The ${mutation.attributeName} attribute was modified.`);
          f();
        }
      }
    };

    // Create an observer instance linked to the callback function
    const observer = new MutationObserver(callback);

    // Start observing the target node for configured mutations
    observer.observe(targetNode, config);

    // Later, you can stop observing
    // observer.disconnect();
  }

 var DomWatcher_ = function(ele,callback){
    var observer = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if (entry.isIntersecting) {
             callback.call(entry.target,entry.isIntersecting);
          }
        });
      }, { threshold: 0.1 });
     
      

      (typeof ele=="string"?document.querySelectorAll(ele):ele).forEach(function(v){
        observer.observe(v); 
      });   
  };
  function abc(key,isIntersecting){
    var src = this.getAttribute(key);
    if(src &&isIntersecting){
        this.removeAttribute(key);
      var node  = this.nodeName;

      if(srcnode.includes(node)){
         this.src = src;
     
      }else{
         this.style.backgroundImage = `url(${src})`;
      }
    }
}
  win.DomWatcher = function(key){
    DomWatcher_(key,function(isIntersecting){
        abc.call(this,key_main.replace(/[\[,\]]/ig,""),isIntersecting);
    });
  };
 
  function ready(){
    domchange(function(){
        DomWatcher(document.querySelectorAll(key_main));

        const allScrollableElements = Array.from(document.querySelectorAll('div')).filter(el => {
            if(el.hascroll) return false;
          const hasScroll = el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth;
          const style = window.getComputedStyle(el);
          const allowsScroll = [style.overflow, style.overflowY, style.overflowX].some(s => s === 'auto' || s === 'scroll');
          return hasScroll && allowsScroll;
        });
        // console.log(allScrollableElements);
        allScrollableElements.forEach(function(v){
            v.hascroll =true;
            v.addEventListener('scroll', handler, false);
            
        }); 
        
    });

    // if (typeof $=='object') {
    //       $("body").on('DOMContentLoaded resize scroll', handler);
    //       $(document).on('append', handler);
    //     $(document).on('remove', handler);
    //   } else if (win.addEventListener) {
    //       document.body.addEventListener('DOMContentLoaded', handler, false); 
    //       document.body.addEventListener('scroll', handler, false);
    //       document.body.addEventListener('resize', handler, false);
    //   } else if (win.attachEvent)  {
    //       document.body.attachEvent('onDOMContentLoaded', handler); 
    //       document.body.attachEvent('onscroll', handler);
    //       document.body.attachEvent('onresize', handler);
    //   } 
  }
  

  if (document.readyState === "loading") {
     if(win.addEventListener){
      win.addEventListener("load",ready, false);
    }else{
      win.attachEvent("onload",ready, false);
    }
  } else {
      // DOM is already ready (readyState is "interactive" or "complete")
      ready();
  }

})(window);