// js/components/status-badge.js
Vue.component('status-badge', {
  template: '#tpl-status',
  props: ['qty','safety'],
  computed:{
    cls(){
      if(this.qty===0) return 'status-empty';
      if(this.qty < this.safety) return 'status-warning';
      return 'status-safe';
    }
  }
});
