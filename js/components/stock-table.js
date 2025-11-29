// js/components/stock-table.js
Vue.component('ba-stock-table', {
  template: '#tpl-stock',
  props: ['stok','upbjjList','kategoriList'],
  data: function(){
    return {
      search:'',
      filterUpbjj:'',
      filterKategori:'',
      stockView:'all',
      sortBy:'judul',
      modal:{show:false,mode:'create',form:{kode:'',judul:'',kategori:'MK Wajib',upbjj:'',lokasiRak:'',harga:0,qty:0,safety:0,catatanHTML:''}},
      confirm:{show:false,target:null},
      tooltip:{show:false,html:'',x:0,y:0}
    };
  },
  computed:{
    kategoriOptions: function(){
      // dependent options: if upbjj selected, only categories present in that upbjj
      if(!this.filterUpbjj) return this.kategoriList;
      var set = {};
      this.stok.forEach(s => {
        if(s.upbjj === this.filterUpbjj) set[s.kategori]=true;
      });
      return Object.keys(set).length ? Object.keys(set) : this.kategoriList;
    },
    filteredStocks: function(){
      var self=this;
      let list = this.stok.slice(); // clone
      // search
      if(this.search){
        const q = this.search.toLowerCase();
        list = list.filter(s => (s.kode+ ' ' + s.judul).toLowerCase().includes(q));
      }
      if(this.filterUpbjj) list = list.filter(s => s.upbjj===this.filterUpbjj);
      if(this.filterKategori) list = list.filter(s => s.kategori===this.filterKategori);
      if(this.stockView==='below') list = list.filter(s => s.qty < s.safety);
      if(this.stockView==='empty') list = list.filter(s => s.qty === 0);
      // sort
      list.sort((a,b)=>{
        const k=this.sortBy;
        if(k==='judul') return a.judul.localeCompare(b.judul);
        return (a[k]||0)-(b[k]||0);
      });
      return list;
    },
    displayedStocks: function(){
      // For performance: return computed filteredStocks (no extra recompute triggered by UI actions)
      return this.filteredStocks;
    },
    tooltipStyle: function(){
      return { top: (this.tooltip.y+10)+'px', left: (this.tooltip.x+10)+'px' };
    }
  },
  watch: {
    filterUpbjj: function(nv,ov){
      // watcher 1
      if(!nv) this.filterKategori='';
    },
    search: function(nv){
      // watcher 2 (example)
      // Could trigger analytics or live suggestions — here we just log
      // console.log('search changed to', nv);
    }
  },
  methods: {
    formatCurrency: function(v){ return 'Rp ' + (v||0).toLocaleString('id-ID'); },
    formatQty: function(n){ return (n==null?0:n) + ' buah'; },
    resetFilters: function(){
      this.search=''; this.filterUpbjj=''; this.filterKategori=''; this.stockView='all'; this.sortBy='judul';
    },
    openCreate: function(){
      this.modal.mode='create';
      this.modal.form = {kode:'',judul:'',kategori:this.kategoriList[0]||'',upbjj:this.upbjjList[0]||'',lokasiRak:'',harga:0,qty:0,safety:0,catatanHTML:''};
      this.modal.show=true;
    },
    openEdit: function(item){
      this.modal.mode='edit';
      // copy
      this.modal.form = JSON.parse(JSON.stringify(item));
      this.modal.show=true;
    },
    closeModal: function(){ this.modal.show=false; },
    saveModal: function(){
      // simple validation
      var f=this.modal.form;
      if(!f.kode || !f.judul){ alert('Kode & Judul wajib diisi'); return; }
      if(this.modal.mode==='create'){
        // emit create to parent
        this.$emit('create', JSON.parse(JSON.stringify(f)));
        this.modal.show=false;
      } else {
        this.$emit('update', JSON.parse(JSON.stringify(f)));
        this.modal.show=false;
      }
    },
    confirmDelete: function(item){
      this.confirm.target = item;
      this.confirm.show = true;
    },
    doDelete: function(){
      this.$emit('delete', this.confirm.target);
      this.confirm.show=false;
    },
    showNote: function(evt, s){
      if(!s.catatanHTML) return;
      var rect = evt.target.getBoundingClientRect();
      this.tooltip = { show:true, html: s.catatanHTML, x: rect.left + window.scrollX, y: rect.top + window.scrollY };
    },
    hideNote: function(){ this.tooltip.show=false; },
    applySearch: function(){ /* handled by v-model + computed */ }
  }
});
