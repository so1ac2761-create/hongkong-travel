(function(){
if(!window.ResizeObserver){window.ResizeObserver=function(cb){this.observe=function(){window.addEventListener('resize',cb);};this.disconnect=function(){window.removeEventListener('resize',cb);};};}
if(!Element.prototype.replaceChildren){Element.prototype.replaceChildren=function(){while(this.firstChild)this.removeChild(this.firstChild);for(var i=0;i<arguments.length;i++)this.appendChild(arguments[i]);};}
if(!Element.prototype.closest){Element.prototype.closest=function(s){var e=this;while(e&&e.nodeType===1){if(e.matches(s))return e;e=e.parentElement;}return null;};}
if(window.HTMLDialogElement&&!HTMLDialogElement.prototype.showModal){HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','');this.classList.add('dialogFallback');};HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.classList.remove('dialogFallback');};}
if(window.Blob&&!Blob.prototype.text){Blob.prototype.text=function(){var blob=this;return new Promise(function(resolve,reject){var r=new FileReader();r.onload=function(){resolve(r.result)};r.onerror=reject;r.readAsText(blob);});};}
})();