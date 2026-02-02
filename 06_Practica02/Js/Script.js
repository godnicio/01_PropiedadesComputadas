const app = Vue.createApp({
  data() {
    return {
      nombre: '',
      cantidad: 1,
      precio: 0,
      carrito: []
    }
  },
  methods: {
    agregarJuego() {
      if (this.nombre === '' || this.precio <= 0 || this.cantidad <= 0) {
        return;
      }

      this.carrito.push({
        nombre: this.nombre,
        cantidad: this.cantidad,
        precio: this.precio
      });

      this.nombre = '';
      this.cantidad = 1;
      this.precio = 0;
    },

    eliminar(index) {
      this.carrito.splice(index, 1);
    }
  },
  
  computed: {
    totalJuegos() {
      return this.carrito.reduce((total, juego) => total + juego.cantidad, 0);
    },
    totalPrecio() {
      return this.carrito.reduce(
        (total, juego) => total + juego.precio * juego.cantidad,
        0
      );
    }
  }
});

app.mount('#carrito');
