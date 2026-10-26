import Card from "../Card";

const CardList = ({ projects }) => {
  return (
    <div>
      {projects.map((project) => (
        <Card key={project.id} project={project} />
      ))}
    </div>
  );
};

export default CardList;
