// js/app.js
new Vue({
  el:'#app',
  data: {
    tab: 'stok',
    data: { upbjjList:[], kategoriList:[], pengirimanList:[], paket:[], stok:[], tracking:[] }
  },
  created: function(){
    var vm = this;
    DataService.loadAll().then(function(json){
      vm.data = json;
    }).catch(function(err){
      console.error(err); alert('Gagal memuat data: ' + err.message);
    });
  },
  methods:{
    // stok handlers
    handleCreateStok: function(newItem){
      // ensure kode unik
      if(this.data.stok.find(s=>s.kode===newItem.kode)){ alert('Kode sudah ada'); return; }
      this.data.stok.push(newItem);
      alert('Data disimpan');
    },
    handleUpdateStok: function(updated){
      var idx = this.data.stok.findIndex(s=>s.kode===updated.kode);
      if(idx>-1) Vue.set(this.data.stok, idx, updated);
      alert('Data diperbarui');
    },
    handleDeleteStok: function(item){
      var idx = this.data.stok.findIndex(s=>s.kode===item.kode);
      if(idx>-1) this.data.stok.splice(idx,1);
      alert('Data dihapus');
    },

    // tracking / order
    handleAddDO: function(doItem){
      // add to data.tracking (store as object keyed by doNo to match original structure)
      var obj = {};
      obj[doItem.doNo] = doItem;
      this.data.tracking.unshift(obj);
      alert('DO disimpan: '+doItem.doNo);
    },
    handleOrderCreated: function(order){
      alert('Order dibuat. Total: ' + (order.total?('Rp '+order.total.toLocaleString('id-ID')):'-'));
    }
  }
});
