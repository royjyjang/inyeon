window.__FOIL=function(P){var TRI=function(b){return b%4},PEACH={0:9,2:3,1:6,3:0},NOBLE=[[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[1,7],[2,6],[5,3],[5,3]];
 var ds=P.day[0],db=P.day[1],tri=[TRI(P.year[1]),TRI(db)];
 var pc=["year","month","hour"].filter(function(k){return P[k]&&tri.some(function(t){return PEACH[t]===P[k][1]})}).length;
 var nd=NOBLE[ds].indexOf(db)>=0,goe=(ds===6||ds===8)&&(db===4||db===10)||(ds===4&&db===10);
 if(nd&&pc)return "ultra";if(pc>=2)return "double";if(nd)return "gold";if(goe)return "steel";if(pc)return "peach";return null};
