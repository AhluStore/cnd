

function post(e,t,n){$.ajax({url:e,type:"POST",data:t,async:true,success:function(e){try{e=JSON.parse(e.trim())}catch(e){}n(e)},error:function(e,t,n){post.STATUS_CODE=n.status;this.success(e.responseText)}})}post.STATUS_CODE=0;


function highestZIndex(){
    return Array.from(document.querySelectorAll('body>*'))
      .map(el => parseFloat(window.getComputedStyle(el).zIndex))
      .filter(zIndex => !isNaN(zIndex))
      .reduce((max, current) => Math.max(max, current), 0);
}
function getJsonFromUrl(url) {
  var regex = /[?&]([^=#]+)=([^&#]*)/g,
      url = url?url:window.location.href,
      params = {},
      match;
  while(match = regex.exec(url)) {
      params[match[1]] = match[2];
  }
  return params;
}
function format_money(price,decimal){

    if(decimal===undefined)decimal =0;

    price = price.toString();

    var a = price.replace(/[^0-9\.]/ig,"");

    return decimal?parseFloat(a).toFixed(decimal):a;

  }

  function money_split(price,thousand){

  if(!thousand) thousand=",";

  price = price.split('').reverse().join('');

      var i = 0;

      var res=[];

      while(i<price.length){

        res.push(price.slice(i,i+3));

          i+=3;

      }

  return res.join(thousand).split("").reverse().join("");

}



function parse_money(price){

  if(!price)return 0;

  return price.toString().replace(/[^0-9\.\-]/ig,"").replace(",","");

}

function show_money_none(price,thousand,decimal){

  if(!thousand) thousand=",";

  if(decimal===undefined) decimal=0;
  if(!price)return 0;

  price = price.toString();

  var below0= 0;

    if (price.indexOf('-') != -1) {

      price = price.replace("-", "");

       below0 = 1;

    }

  var a = price.replace(/[^0-9\.]/ig,"");

    





  if(a.length<=3){

    return (below0?"-":"")+format_money(a);

  }

  //spilt

  a = format_money(a,decimal);

  if(a.indexOf('.')!=-1){

    var left = a.substr(0,a.indexOf('.'));

    var right = a.substr(a.indexOf('.')+1);

    if(left.length<=3){

      return (below0?"-":"")+left+"."+right;

    }

    return (below0?"-":"")+money_split(left)+"."+right;

  }

  return (below0?"-":"")+money_split(price);

}



function show_money(price,thousand,decimal){

  if(!price) return price;

  if(!thousand) thousand=",";

  if(decimal===undefined) decimal=0;

  price = price.toString();

  var a = price.replace(/[^0-9\.]/ig,"");

  if(a.length<=3){

    return format_money(a)+CURRENCY;

  }



  //spilt

  a = format_money(a,decimal);

  if(a.indexOf('.')!=-1){

    var left = a.substr(0,a.indexOf('.'));

    var right = a.substr(a.indexOf('.')+1);

    if(left.length<=3){

      return left+"."+right+CURRENCY;

    }

    return money_split(left)+"."+right+CURRENCY;

  }

  return ""+money_split(a)+CURRENCY;

}


function delay(callback, ms) {

  var timer = 0;

  return function() {

    var context = this, args = arguments;

    clearTimeout(timer);

    timer = setTimeout(function () {

      callback.apply(context, args);

    }, ms || 300);

  };

}
function copy(s,f) { 
    navigator.clipboard.writeText(s).then(() => {
      if(f){
        f(1);
      }else{
        alert(s+" Copied.");
      }
    }).catch((e) => {
      if(f){
        f(e);
      }else{
        alert(s+" can not be copied.");
      }
    });
}