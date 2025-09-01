import useFormData from "./hooks/useFormData.js";
import './FormHook.css';

function FormHook() {
  const { formData, handleChange, handleSubmit, submitted } = useFormData({
    matricula: '',
    nombre: '',
    apellidos: '',
    edad: '',
    universidad: '',
    carrera: '',
  });

  return (
    <div className="container">
      <div className="form-block">
        <form onSubmit={handleSubmit}>
          <h2>Formulario de Registro</h2>
          <input type="text" name="matricula" placeholder="Matrícula" value={formData.matricula} onChange={handleChange} />
          <input type="text" name="nombre" placeholder="Nombre" value={formData.nombre} onChange={handleChange} />
          <input type="text" name="apellidos" placeholder="Apellidos" value={formData.apellidos} onChange={handleChange} />
          <input type="number" name="edad" placeholder="Edad" value={formData.edad} onChange={handleChange} />
          <input type="text" name="universidad" placeholder="Universidad" value={formData.universidad} onChange={handleChange} />
          <input type="text" name="carrera" placeholder="Carrera" value={formData.carrera} onChange={handleChange} />
          <button type="submit">Enviar</button>
        </form>

        {submitted && (
          <div className="output">
            <h3>Datos enviados:</h3>
            <p><strong>Matrícula:</strong> {formData.matricula}</p>
            <p><strong>Nombre:</strong> {formData.nombre}</p>
            <p><strong>Apellidos:</strong> {formData.apellidos}</p>
            <p><strong>Edad:</strong> {formData.edad}</p>
            <p><strong>Universidad:</strong> {formData.universidad}</p>
            <p><strong>Carrera:</strong> {formData.carrera}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default FormHook;
