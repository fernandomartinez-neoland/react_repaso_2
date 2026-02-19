interface peticiones {
  mostrar: any;
}
function Hermano({mostrar}:peticiones) {
  return (
    <>
      <div className="bloque_img">
        {(mostrar.activo==="hermano"||mostrar.activo==="mostrar") && (
          <img src="https://upload.wikimedia.org/wikipedia/commons/9/9b/LOL-Surprise-Logo.png" />
        )}
        <button
          onClick={()=>mostrar.setActivo("hermano")}
        >
          Imagen Hermano
        </button>
      </div>
    </>
  );
}

export default Hermano;
