class Country {
  constructor(name, continent, population) {
    this.name = name;
    this.continent = continent;
    this.population = population;
  }
}

export function ExerciseBasicTen() {
  const countries = [
    new Country("Germany", "Europe", 84748242),
    new Country("Sweden", "Europe", 10278577),
    new Country("Japan", "Asia", 123335513),
    new Country("China", "Asia", 1425626240),
    new Country("Spain", "Europe", 47835532),
    new Country("Brazil", "South America", 216529996),
    new Country("Canada", "North America", 38818002),
  ];

  return (
    <div>
      <table>
        <tr>
          <th>Country</th>
          <th>Continent</th>
          <th>Population</th>
        </tr>
        {countries
          .sort((a, b) => b.population - a.population)
          .map((country) => (
            <tr>
              <td>{country.name}</td>
              <td>{country.continent}</td>
              <td>{country.population}</td>
            </tr>
          ))}
      </table>
    </div>
  );
}
