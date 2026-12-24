(function(win){
	var loaded =0;
	 		$(document).on("click","[data-ripple]",e => {
	 			if(loaded==0){
	 				loaded =1;
	 				$('body').append(`<style>[data-ripple] .ripple{position: absolute;background: rgba(255, 255, 255, 0.3);border-radius: 50%;-webkit-transform: scale(0);-ms-transform: scale(0);transform: scale(0);-webkit-animation: ripple 0.5s linear;animation: ripple 0.5s linear;pointer-events: none}@-webkit-keyframes ripple{to{-webkit-transform: scale(4);transform: scale(4);opacity: 0}}@keyframes ripple{to{-webkit-transform: scale(4);transform: scale(4);opacity: 0}}</style>`);
	 			}
				var button = e.target;  
			    const ripple = document.createElement("span");
			    const rect = button.getBoundingClientRect();
			    const size = Math.max(rect.width, rect.height);
			    ripple.style.width = ripple.style.height = `${size}px`;
			    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
			    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
			    ripple.className = "ripple";
			    button.appendChild(ripple);
			    setTimeout(() => ripple.remove(), 500);
			 
			});
})(window);