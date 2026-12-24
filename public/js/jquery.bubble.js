!function(e){e.fn.buoyant=function(t){var l=e.extend({containerClass:"buoyant-container",parentClass:"buoyant-parent",elementClass:"",imgSrc:"",width:50,height:-1,backgroundColor:"black",fps:60,numberOfItems:4,minRadius:10,maxRadius:40,minSpeed:20,maxSpeed:70,collisionEfficiency:1,gravity:0,trails:!1,colliding:!1},t),h=this,i=h.width(),n=h.parent().innerHeight(),f=[],v=[],x=[];h.parent().addClass(l.parentClass),this.each(function(){e(this).addClass("buoyant-container"),e(this).addClass(l.containerClass)});function s(t,i,n,s,a){var e;this.x=t,this.y=i,this.r=n,this.w=2*n,this.h=2*n,this.vx=s,this.vy=a,e=l.imgSrc?document.createElement("img"):document.createElement("span"),l.imgSrc&&(e.src=l.imgSrc),l.elementClass&&e.classList.add(l.elementClass),e.style.height=this.h+"px",e.style.width=this.w+"px",e.style.marginLeft="-"+this.r+"px",e.style.marginTop="-"+this.r+"px",e.style.left=this.x+"px",e.style.top=this.y+"px",x.push(e),h.append(e),this.step=function(t){this.x+=this.vx/l.fps*t,this.y+=this.vy/l.fps*t},this.getMomentum=function(){return console.log(1),1},this.halt=function(){this.vx=0,this.vy=0},this.update=m(this),f.push(this)}function m(t){t.x+=t.vx/l.fps,t.y+=t.vy/l.fps,t.vy+=l.gravity,t.x+t.vx/l.fps+t.r>i?(t.vx=-1*Math.abs(t.vx),t.vx=t.vx*l.collisionEfficiency):t.x+t.vx/l.fps-t.r<0&&(t.vx=Math.abs(t.vx),t.vx=t.vx*l.collisionEfficiency),t.y+t.vy/l.fps+t.r>n?(t.vy=-1*Math.abs(t.vy),t.vy=t.vy*l.collisionEfficiency):t.y+t.vy/l.fps-t.r<0&&(t.vy=Math.abs(t.vy),t.vy=t.vy*l.collisionEfficiency)}function p(t,i){return Math.sqrt((t.x-i.x)*(t.x-i.x)+(t.y-i.y)*(t.y-i.y))}function d(t,i){if(Math.abs(t.x-i.x)<=t.r+i.r&&Math.abs(t.y-i.y)<=t.r+i.r&&p(t,i)<=t.r+i.r)return!0}for(var u=0;u<l.numberOfItems;u++)new s(Math.random()*i,Math.random()*n,l.minRadius+Math.random()*(l.maxRadius-l.minRadius),(l.minSpeed+Math.random()*(l.maxSpeed-l.minSpeed))*[1,-1][Math.floor(Math.random()+.5)],(l.minSpeed+Math.random()*(l.maxSpeed-l.minSpeed))*[1,-1][Math.floor(Math.random()+.5)]);for(u=0;u<f.length-1;u++)for(var a=u+1;a<f.length;a++)v.push([f[u],f[a]]);for(u in v){d(v[u][0],v[u][1])}return window.onresize=function(){i=h.width(),n=h.parent().innerHeight()},setInterval(function(){if(l.trails,l.colliding)for(u in v){var t=v[u][0],i=v[u][1];if(d(t,i)){var n=Math.atan((i.y-t.y)/(i.x-t.x)),s=(t.r,i.r,p(t,i),Math.cos(n),Math.sin(n),Math.cos(n)*t.vx+Math.sin(n)*t.vy),a=Math.cos(n)*t.vy-Math.sin(n)*t.vx,e=Math.cos(n)*i.vx+Math.sin(n)*i.vy,h=Math.cos(n)*i.vy-Math.sin(n)*i.vx,o=((t.m-i.m)*s+2*i.m*e)/(t.m+i.m),r=a,c=(2*t.m*s-(t.m-i.m)*e)/(t.m+i.m),y=h;t.vx=Math.cos(n)*o-Math.sin(n)*r,t.vy=Math.cos(n)*r+Math.sin(n)*o,i.vx=Math.cos(n)*c-Math.sin(n)*y,i.vy=Math.cos(n)*y+Math.sin(n)*c,t.vx=t.vx*l.collisionEfficiency,t.vy=t.vy*l.collisionEfficiency}}for(u in f)x[u].style.left=f[u].x+"px",x[u].style.top=f[u].y+"px",m(f[u])},1e3/l.fps),this.each(function(){e(this).css("height",n+"px"),setTimeout(function(){i=h.width(),n=h.parent().innerHeight()},100)})}}(jQuery);


/*----------------------------- bubble -----------------------------*/
(function($){
	const 
	defaults = {
		messageNoSupport:'Your browser must support Canvas element.',
		namespace:'bubble_', 
		img:[], 
		imgSize:{
			min:30, 
			max:80 
		}, 
		imgs:false, 
		bubbles:false, 
		shadowColor:[
			'#F00', 
			'#0F0' 
		], 
		shadowBlur:1, 
		background:{
			0:'#FFF', 
			1:'#FFF' 
		}, 
		granularity:0.01, 
		globalCompositeOperationBackground:'source-over', 
		globalCompositeOperationObject:'source-over', 
		bubbleFunc:false, 
		radiusFunc:false, 
		angleFunc:false, 
		velocityFunc:false, 
		animate:true 
	}, 
	selectorRule = {
		id:'#', 
		class:'.' 
	};
	$.fn.bubble = function(options){
		let 
		configs = {}, 
		el = this, 
		lenEl = el.length;
		if(lenEl === 0)
		return this;
		if(lenEl > 1){
			el.each(function(){
				$(this).bubble(options);
			});
			return this;
		}
		let 
		canvas, 
		linearGradient, 
		canvasWidth, 
		canvasHeight, 
		bubblesConfigs = [], 
		imgsConfigs = [], 
		funcDestructor = () => {
			lenEl = 
			funcInit = 
			funcGetRandomInt = 
			funcGetRandomArray = 
			funcImgLoad = 
			funcPutCanvas = 
			funcEditConfigs = 
			funcPutCanvasAttribute = 
			funcPutCanvasBackground = 
			funcPutBubblesConfigs = 
			funcGetRandomNumber = 
			funcDestructor = void 0;
		}, 
		funcInit = () => {
			configs = $.extend(
				{}, 
				defaults, 
				options 
			);
			funcImgLoad((eleImg) => {
				funcPutCanvas();
				funcEditConfigs();
				funcPutCanvasAttribute();
				funcPutCanvasBackground();
				funcPutBubblesConfigs(eleImg);
				funcShowBubbles();
				funcDestructor();
			});
		}, 
		funcGetRandomNumber = () => {
			return Math.random();
		}, 
		funcGetRandomInt = (
			min, 
			max 
		) => {
			return Math.floor(
				Math.random() * (
					max + 1 - min 
				) 
			) + min;
		}, 
		funcGetRandomArray = (array) => {
			return array[Math.floor(Math.random() * array.length)];
		}, 
		funcImgLoad = (callback) => {
			let 
			eleImg = [], 
			l = configs.img.length;
			if(l === 0)
			callback(eleImg);
			let 
			count = 0;
			for(var i = 0;i < l;++i){
				eleImg[i] = $('<img>');
				eleImg[i]
				.on(
					'load error', 
					() => {
						count++;
						if(l === count)
						callback(eleImg);
					} 
				);
				eleImg[i].attr(
					'src', 
					configs.img[i] 
				);
			}
		}, 
		funcPutCanvas = () => {
			el.append('\
				<canvas class="' + configs.namespace + 'canvas">\
					' + configs.messageNoSupport + '\
				</canvas>\
			');
			const 
			eleCanvas = $(selectorRule.class + configs.namespace + 'canvas', el);
			canvasWidth = el.width();
			canvasHeight = el.height();
			eleCanvas
			.attr({
				'width':canvasWidth, 
				'height':canvasHeight 
			});
		}, 
		funcEditConfigs = () => {
			if(configs.bubbles === false)
			configs.bubbles = Math.floor(
				configs.granularity * (
					canvasWidth + 
					canvasHeight 
				) 
			);
			if(configs.imgs === false)
			configs.imgs = Math.floor(
				configs.granularity * (
					canvasWidth + 
					canvasHeight 
				) 
			);
			if(configs.bubbleFunc === false)
			configs.bubbleFunc = () => {
				return 'hsla(0, 0%, 100%, ' + 0.1 * funcGetRandomNumber() + ')';
			};
			if(configs.radiusFunc === false)
			configs.radiusFunc = () => {
				return funcGetRandomNumber() * canvasWidth / 30;
			};
			if(configs.angleFunc === false)
			configs.angleFunc = () => {
				return funcGetRandomNumber() * Math.PI * 2;
			};
			if(configs.velocityFunc === false)
			configs.velocityFunc = () => {
				return funcGetRandomNumber();
			};
		}, 
		funcPutCanvasAttribute = () => {
			const 
			eleCanvas = $(selectorRule.class + configs.namespace + 'canvas', el);
			canvas = eleCanvas.get(0).getContext('2d');
			canvas.shadowBlur = configs.shadowBlur;
		}, 
		funcPutCanvasBackground = () => {
			linearGradient = canvas.createLinearGradient(
				0, 
				0, 
				canvasWidth, 
				canvasHeight 
			);
			for(var offset in configs.background)
			linearGradient.addColorStop(
				offset, 
				configs.background[offset] 
			);
		}, 
		funcPutBubblesConfigs = (eleImg) => {
			for(var i = 0, l = configs.bubbles;i < l;++i)
			bubblesConfigs.push({
				bubbleFunc:(configs.bubbleFunc).call(), 
				shadowColor:funcGetRandomArray(configs.shadowColor), 
				x:funcGetRandomNumber() * canvasWidth, 
				y:funcGetRandomNumber() * canvasHeight, 
				radius:(configs.radiusFunc).call(), 
				angle:(configs.angleFunc).call(), 
				velocity:(configs.velocityFunc).call() 
			});
			if(eleImg.length){
				for(var i = 0, l = configs.imgs;i < l;++i)
				imgsConfigs.push({
					eleImg:funcGetRandomArray(eleImg), 
					x:funcGetRandomNumber() * canvasWidth, 
					y:funcGetRandomNumber() * canvasHeight, 
					size:funcGetRandomInt(
						configs.imgSize.min, 
						configs.imgSize.max 
					), 
					radius:(configs.radiusFunc).call(), 
					angle:(configs.angleFunc).call(), 
					velocity:(configs.velocityFunc).call() 
				});
			}
		}, 
		funcShowBubbles = (timestamp) => {
			if(configs.animate)
			window.requestAnimationFrame((timestamp) => funcShowBubbles(timestamp));
			canvas.globalCompositeOperation = configs.globalCompositeOperationBackground, 
			canvas.fillStyle = linearGradient, 
			canvas.fillRect(
				0, 
				0, 
				canvasWidth, 
				canvasHeight 
			), 
			canvas.globalCompositeOperation = configs.globalCompositeOperationObject, 
			bubblesConfigs.forEach((object) => {
				canvas.beginPath(), 
				canvas.arc(
					object.x, 
					object.y, 
					object.radius, 
					0, 
					2 * Math.PI 
				), 
				canvas.shadowColor = object.shadowColor, 
				canvas.fillStyle = object.bubbleFunc, 
				canvas.fill(), 
				object.x += Math.cos(object.angle) * object.velocity, 
				object.y += Math.sin(object.angle) * object.velocity, 
				object.x - object.radius > canvasWidth && (object.x = -object.radius), 
				object.x + object.radius < 0 && (object.x = canvasWidth + object.radius), 
				object.y - object.radius > canvasHeight && (object.y = -object.radius), 
				object.y + object.radius < 0 && (object.y = canvasHeight + object.radius);
			});
			imgsConfigs.forEach((object) => {
				size = configs.imgMaxSize
				canvas.drawImage($(object.eleImg).get(0), object.x, object.y, object.size, object.size), 
				object.x += Math.cos(object.angle) * object.velocity, 
				object.y += Math.sin(object.angle) * object.velocity, 
				object.x - object.radius > canvasWidth && (object.x = -object.radius), 
				object.x + object.radius < 0 && (object.x = canvasWidth + object.radius), 
				object.y - object.radius > canvasHeight && (object.y = -object.radius), 
				object.y + object.radius < 0 && (object.y = canvasHeight + object.radius);
			});
		};
		funcInit();
		return this;
	};

	var loaded =0;
	function load(){
		if(loaded==0){
			loaded =1;
					$("body").append(`<style>.bubble_canvas{
			min-width:100vw;
			min-height:100vh;
			position:fixed;
			top:0;
			left:0;
			z-index:-1;
		}
		.circles {
					display: block;
					width: 20px;
					height: 20px;
					background: #fff;
					border-radius: 50%;
					position: absolute;
					opacity: 0.5;
					z-index: -1;
				}
		</style>`);
		}
	}
	window.bubble = function (ele){
		load();
		config = $.extend({
				img:[
					'https://www.jqueryscript.net/demo/animated-bubble-background/img/pink.png', 
					'https://www.jqueryscript.net/demo/animated-bubble-background/img/yellow.png', 
					'https://www.jqueryscript.net/demo/animated-bubble-background/img/green.png' 
				], 
				shadowColor:[
					'#8bcecb', 
					'#f2a2b9', 
					'#f4b6d1', 
					'#ca98c3', 
					'#fff231', 
					'#4ab7d0' 
				],
				background:{
				0:'#fff',
				1:'#fafafa'
			},
		},config,true);

		ele.bubble(config);
	};

	window.particles = function(ele,options){
		load();

		ele.buoyant($.extend({
			numberOfItems: 20,
			backgroundColor: "#C0392B",
			minRadius: 5,
			maxRadius: 30,
			elementClass: 'circles'
		},options,true);
	}; 
	
})(jQuery);





/*----------------------------- /bubble -----------------------------*/