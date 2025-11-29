// js/components/do-tracking.js
Vue.component('do-tracking', {
  template: '#tpl-tracking',
  props: ['trackingData','paketList','pengirimanList'],
  data: function(){
    return {
      q:'',
      list: [],
      modal:{show:false, form:{nim:'',nama:'',ekspedisi:'',paket:'',tanggalKirim:'',total:0,doNo:''}},
      selectedPaket:null
    };
  },
  created: function(){
    // normalize trackingData (the JSON structure used array of objects with DO keys)
    this.list = this.normalizeTracking(this.trackingData);
  },
  methods:{
    normalizeTracking(raw){
      var out=[];
      raw.forEach(obj=>{
        // each object has a single key like DO2025-0001
        var key = Object.keys(obj)[0];
        var v = obj[key];
        v.doNo = key;
        out.push(v);
      });
      return out;
    },
    doSearch: function(){
      var q = (this.q||'').trim();
      if(!q){ this.list = this.normalizeTracking(this.trackingData); return; }
      var all = this.normalizeTracking(this.trackingData);
      this.list = all.filter(e => e.doNo.includes(q) || e.nim.includes(q));
    },
    clearSearch: function(){
      this.q=''; this.list = this.normalizeTracking(this.trackingData);
    },
    openAdd: function(){ this.modal.show=true; this.modal.form = {nim:'',nama:'',ekspedisi:this.pengirimanList[0]?this.pengirimanList[0].nama:'',paket:'',tanggalKirim:(new Date()).toISOString().slice(0,10),total:0,doNo:''}; },
    onPaketChange: function(){
      var code = this.modal.form.paket;
      this.selectedPaket = this.paketList.find(p=>p.kode===code);
      this.modal.form.total = this.selectedPaket ? this.selectedPaket.harga : 0;
    },
    formatDate: function(d){
      if(!d) return '';
      var dt = new Date(d);
      var monthNames = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
      return dt.getDate() + ' ' + monthNames[dt.getMonth()] + ' ' + dt.getFullYear();
    },
    formatCurrency: function(v){ return 'Rp ' + (v||0).toLocaleString('id-ID'); },
    saveDO: function(){
      // simple validation
      var f=this.modal.form;
      if(!f.nim || !f.nama || !f.paket){ alert('Lengkapi NIM, Nama, dan Paket'); return; }
      // generate DO number: DO + year + sequence (derive from existing)
      var year = (new Date()).getFullYear();
      var maxSeq = 0;
      this.list.forEach(e => {
        var m = e.doNo.match(/DO(\d{4})-(\d+)/);
        if(m && parseInt(m[1])===year){
          maxSeq = Math.max(maxSeq, parseInt(m[2]));
        }
      });
      var seq = (maxSeq+1).toString().padStart(4,'0');
      var doNo = 'DO' + year + '-' + seq;
      f.doNo = doNo;
      f.status = 'Dalam Perjalanan';
      f.perjalanan = [{ waktu: (new Date()).toISOString().replace('T',' ').slice(0,19), keterangan: 'Dibuat DO' }];
      // push to list & emit
      this.list.unshift(Object.assign({}, f));
      this.$emit('add-do', Object.assign({}, f));
      this.modal.show=false;
    }
  }
});
