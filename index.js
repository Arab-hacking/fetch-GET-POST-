const log = console.log.bind();

// async function getInfo() {
//   const data = await fetch(
//     "https://api.github.com/repos/javascript-tutorial/en.javascript.info/commits",
//   )
//     .then((response) => response.json())
//     .then((commits) => commits);
//   log(data);

//   await data.forEach((element) => {
//     log(`Почта: ${element.commit.author.email}`);
//   });
// }

// getInfo();

async function getCars() {
  const dataCars = await fetch("https://api.cars-base.ru/marks?pageSize=5&fields=id%2Cname%2Ccyrillic_name&sort_by=name&token=test")
    .then((response) => response.json())
    .then((nameCars) => nameCars);
  console.log(dataCars);

  await dataCars.data.forEach((elementCars) => {
    console.log(`Название: ${elementCars.name}`);
  });
}

getCars();