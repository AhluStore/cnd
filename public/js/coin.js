(function(win){
	function listcoins(f){
	    fetch("https://faucet.donggiatri.click/modules/crypto/coin.php").then(function(e){return e.json()}).then(function(e){
	      var data = e.data.cryptoCurrencyList;
	      // console.log(data);
	      f(data);
	    });
	  }


	 window.pickerCoin = function(){
	 	var idtimer=null;

	 	var options ={
		    height:150,
		    data:`
		    <div class="boxchoosernap" style="height: 100%;overflow: hidden;display: flex;flex-direction: column;    padding-bottom: 24px;">
		    <p class="welcome-s">${data.title}</p>
		    <div class="listcoins" style="flex: 1;overflow-y: auto;">
		        
		    </div>
		     <div class="text-center autogrid">
		             
		        </div>
		    </div> 
		    `,
		    afterClose : function(){
		    	if(idtimer){
		    		clearInterval(idtimer);
		    	}

		    	idtimer = null;
		    },
		    beforeOpen:function(sheetId){
		         var box = $("#"+sheetId); 
		         var render = function(data){

		         	 box.find(".listcoins").html(`<table class="table">
				        <thead> 
				          <th class="text-[#9CA3AF]  ">Symble</th>
				          <th class="text-[#9CA3AF]  ">Price</th> 
				          <th class="text-[#9CA3AF]  ">1h%</th>  
				        </thead>
				        <tbody>
				          ${data.map(function(v){
				             var n = v.quotes.filter(function(kk){
				              return kk.name=="USD";
				            })[0];
				            // console.log(n);
				            return `<tr>
				              <td class="text-[12px]">
				                <div class="flex" style="align-items: center;">
				                  <img style="margin-right:4px" src="https://s2.coinmarketcap.com/static/img/coins/64x64/${v.id}.png" width="24" height="24" /> ${v.symbol}</div>
				                ${show_money_none(v.totalSupply)}
				              </td>
				              <td class="text-[12px]">${show_money_none(n.price.toFixed(5))}</td>
				              <td><span class="text-[${n.percentChange1h>0?"green":"red"}]">${n.percentChange1h.toFixed(2)}%</span></td> 
				            </tr>`;
				          }).join("")}
				        </tbody>
				      </table>`);
		         };

		        listcoins(render);
		         idtimer = setInterval(function(){
		        	 listcoins(render);
		        },40*1000);
		    }
		};

		return openSheet(options);
	};

})(window);