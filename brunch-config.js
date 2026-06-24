module.exports = {
  files: {
    javascripts: {
      joinTo: 'app.js'
    },
    stylesheets: {
      joinTo: 'app.css'
    }
  },
  plugins: {
    terser: {
      mangle: true,
      compress: {
        global_defs: {
          DEBUG: false
        }
      }
    }
  },
  paths: {
    watched: ['app'],
    public: 'public'
  },
  server: {
    port: 3000,
    hostname: 'localhost'
  }
};
