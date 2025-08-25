import PropTypes from "prop-types";

function Item({ nome, genero, artista, ano_lancamento, album}) {
  return (
    <>
      <li> {nome}-{genero} - {artista} -{ano_lancamento }- {album}</li>


    </>
  );
}

Item.propTypes = {
  
  nome: PropTypes.string.isRequired,
  ano_lancamento: PropTypes.number,
  artista: PropTypes.string.isRequired,
  genero: PropTypes.string.isRequired,
  album: PropTypes.string.isRequired,
};

export default Item;
