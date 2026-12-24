(function(win){
    var servers = {};
    var nn=[];
    function ready(f){
        nn.push(f); 
        if(typeof Firebase===undefined){
            LoadJS("https://faucet.donggiatri.com/js/firebase.js").then(function(){
                nn.map(function(v){
                    v();
                });
                nn = null;
            });
        }else{
           nn.map(function(v){
                    v();
                });
                nn = null;
        }
    }
    win.AServer = function (options){

        return new Promise(function(a,b){
            ready(function(){
                options = $.extend({},options,true);
                var fb = new Firebase(options.host||"https://tuech-7969b-default-rtdb.firebaseio.com");
                    var qraccess = fb.child(options.zone||'60sec');
                    var loaded =0;


                    function send(n){
                       var data={};
                       data.data = n;
                       data.user = {
                            _id:""
                        };
                        qraccess.push(data);
                    }
                var calls =[];    
                var methods={
                    send:send ,
                    message: function(f){
                        calls.push(f);
                    }
                };

                    qraccess.limitToLast(1).on("child_added",function(snapshot){
                      if(loaded==0){
                        setTimeout(function(){
                          loaded =1;
                        },1000);
                        return;
                      }
                      var data = snapshot.val();
                      console.log(`${options.host} Server data: `,data);
                      var u = data.user;
                      data = data.data;
                      

                      calls.map(function(v){
                        v(u,data);
                      });
                        
                    });

                 servers[options.host] = methods;

                 a(methods);
            });
        });
        
      };
      
      AServer.send = function(data){
        for(var i in servers){
            servers[i].send(data);
        }
      };
      //admin listen then notify all
        if(win.$){
            $(document).on("__",function(e,args){
                AServer.send(args);
            });
        }else{
            //win.dispatchEvent( new CustomEvent('onUser',{detail:{args:u}}) );
            win.addEventListener("__",function(e){
                 var args = e.detail.args;
                 if(args){
                    AServer.send(args);
                 }
            });
        }
    })(window);