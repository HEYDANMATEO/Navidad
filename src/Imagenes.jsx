function Imagenes() {
    return (
        <>
        <div>
        <h1>
            Hola mundo desde Imagenes
        </h1>
    </div>
        <div id="carouselExampleIndicators" class="carousel slide">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="https://cdn.prod.website-files.com/649a2a6565618c064324ae7c/6760a009fc4e1af3d071a0b6_67609fd149c83323ef5f5b6f_pexels-lorna-pauli-1320744316-29788983.jpeg" width="350" height="550" class="d-block w-100" alt="..." />
    </div>
    <div class="carousel-item">
      <img src="https://fotografias.lasexta.com/clipping/cmsimages01/2019/12/10/7E762114-9E3C-4120-BE94-F32F2CC132E3/98.jpg?crop=800,450,x0,y41&width=1900&height=1069&optimize=high&format=webply" width="350" height="550" class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src="https://escapadas.mexicodesconocido.com.mx/wp-content/uploads/2024/11/Navidad-en-Mexico-2024-PORTADA.png" width="350" height="550" class="d-block w-100" alt="..."/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
    </>
    )
}
export default Imagenes