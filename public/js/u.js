(function(win){
   function uuidv4() {
    return '00-0-4-1-000'.replace(/[^-]/g,
            s => ((Math.random() + ~~s) * 0x10000 >> s).toString(16).padStart(4, '0')
    );
}
function getUA() {
        let device = "User";
        const ua = {
            "Generic Linux": /Linux/i,
            "Android": /Android/i,
            "BlackBerry": /BlackBerry/i,
            "Bluebird": /EF500/i,
            "Chrome OS": /CrOS/i,
            "Datalogic": /DL-AXIS/i,
            "Honeywell": /CT50/i,
            "iPad": /iPad/i,
            "iPhone": /iPhone/i,
            "iPod": /iPod/i,
            "macOS": /Macintosh/i,
            "Windows": /IEMobile|Windows/i,
            "Zebra": /TC70|TC55/i,
        }
        Object.keys(ua).map(v => navigator.userAgent.match(ua[v]) && (device = v));
        return device;
    }

  var u =null; 
  var io = null;
  var key ="pluto_u";

  if(typeof appconfig=="object"){
    key = appconfig.id;
  }


  function triggerEvent(e,data){  
      if(typeof $=="object"){
          $(document).trigger(e,[data]);
       }
       win.dispatchEvent( new CustomEvent(e,{detail:{user:data}}) ); 
  }

  function iosend(data){
     if(io){
      
      io.send(data,{
        _id:u?u.id:"__"
      });
     }
  }

  var loaded =0;
  win.getUser = function (options){
    if(u){
      return u;
    }


    options = options||{};
    if(options.server){
     
      // options.server = {host:"https://tuech-7969b-default-rtdb.firebaseio.com",zone:"vn"};
      ServerStorage(options.server).then(function(r){
        io = r;
         
        r.message(function(data){
          if(options.io){
              options.io(d);
           }
        });

        var online = function(e){
           iosend({login:1});
        };
        var offline = function(e){
           iosend({logout:1});
        };
        win.addEventListener("unload",offline);
        win.addEventListener("online",online);
        win.addEventListener("offline",offline);
        online();
      });
    }
     
    u = win.localStorage.getItem(key);
    if(!u){
       u = {
          id: uuidv4(),
          name : getUA()
       };
    }else{
       u = JSON.parse(u);
    }
    if(!u.name)u.name = getUA();

    u.logout = function(f){
      var nu = u.data();

      for(var i in nu){
        delete this[i]; 
      }

      win.localStorage.removeItem(key,"{}");

      if(f)f(nu); 
      triggerEvent("onLogout",nu);

      return this;
    };

    u.update = function(data){
      for(var i in data){
        if(typeof data[i]!=="function"){
          this[i]  =data[i];
        }
        
      }
      this.save(); 
      return this;
    };
    u.set = function(k,v){
      this[k]  =v;
      this.save(); 


      triggerEvent("onUserDataChanged",{
        k:k,
        v:v
      });
      
      return this;
    };
    u.data = function(){
      var a = JSON.stringify(this); 
      return JSON.parse(a);
    };
    u.save = function(){
      var a = JSON.stringify(this);
      try{
        //store local
        win.localStorage.setItem(key,a);
      }catch(eeee){
         console.log(eeee);
      }
      //notififiserver io
      iosend({data:JSON.parse(a)});
      triggerEvent("onUserChanged",this);
      return this;
    };
    u.has = function(k){
      var me = this;
       return new Promise(function(a,b){
           if(me[k]){
              a(me[k]);
            }
       });
     
    };


    if(loaded==0){
      loaded =1;
      triggerEvent("onUser",u);
    }
    

    
    return u;
  };

  function readyload(){
    var u = getUser();
       if(u){
         triggerEvent("onUser",u);
         
       }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded",readyload);
  } else { 
    readyload();
  }
     
})(window);