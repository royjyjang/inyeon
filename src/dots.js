/* No block of text on this site ends with a period. They only stand between two sentences, and the last one is taken off as the text arrives, before it is drawn.
   Left as written: "There you are.", the paid readings, the answers in Me, the pages about saju and privacy, and the page for hard moments */
(function(){
"use strict";
var KEEP=".read2 .sec,.read2 .lk,.faq details p,#ws20,#pv20>p,.care,script,style,textarea,select",
 END=/^([\s\S]*[^\s.])\.(\s*)$/,PART=/(?:\b[ap]\.m|\bU\.S|\bD\.C|\bvs|\bNo|There you are)\.\s*$/,
 BLOCK=/^(?:P|LI|DIV|H[1-6]|SUMMARY|BUTTON|LABEL|SMALL|TD|TH|SECTION|ARTICLE|ASIDE|DT|DD|OL|UL|TABLE|BR)$/;
/* is this the last thing to read in its line or block? */
function last(n){
 for(;;){
  for(var s=n.nextSibling;s;s=s.nextSibling){if(s.nodeType===1&&BLOCK.test(s.tagName))return true;if(s.textContent.trim())return false}
  n=n.parentNode;if(!n||BLOCK.test(n.tagName))return true}}
function one(n){var m=END.exec(n.data);if(m&&!PART.test(n.data)&&n.parentElement&&!n.parentElement.closest(KEEP)&&last(n))n.data=m[1]+m[2]}
function run(e){if(e.nodeType===3)one(e);else if(e.nodeType===1){var w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode()))one(n)}}
new MutationObserver(function(M){M.forEach(function(m){m.addedNodes.forEach(run)})}).observe(document.body,{childList:true,subtree:true});
run(document.body)
})();
