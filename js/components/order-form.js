// js/components/order-form.js
Vue.component('order-form', {
  template: '#tpl-order',
  props: ['paketList'],
  data: function(){
    return {
      form:{paket:'',qty:1},
      selected:null,
      lastOrder:null
    };
  },
  methods:{
    onPaketChange: function(){
      this.selected = this.paketList.find(p=>p.kode===this.form.paket);
    },
    formatCurrency: function(v){ return 'Rp ' + (v||0).toLocaleString('id-ID'); },
    createOrder: function(){
      if(!this.form.paket || this.form.qty < 1){ alert('Pilih paket & jumlah valid'); return; }
      var paket = this.paketList.find(p=>p.kode===this.form.paket);
      var total = paket.harga * this.form.qty;
      this.lastOrder = { paket: paket.kode, qty: this.form.qty, total: total };
      this.$emit('order-created', this.lastOrder);
      // reset qty but keep selected paket
      this.form.qty = 1;
    }
  }
});
