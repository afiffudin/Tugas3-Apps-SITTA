// js/services/api.js
// simple data service: fetch JSON from /data/dataBahanAjar.json
var DataService = {
  loadAll: function(){
    return fetch('data/dataBahanAjar.json')
      .then(function(res){
        if(!res.ok) throw new Error('Gagal memuat data');
        return res.json();
      });
  }
};
