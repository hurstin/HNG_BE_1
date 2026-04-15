export const fetchProfileData = async (name) => {
  const genderizeUrl = `https://api.genderize.io?name=${name}`;
  const agifyUrl = `https://api.agify.io?name=${name}`;
  const nationalizeUrl = `https://api.nationalize.io?name=${name}`;

  const [genderRes, agifyRes, nationalizeRes] = await Promise.all([
    fetch(genderizeUrl).then(res => res.json()),
    fetch(agifyUrl).then(res => res.json()),
    fetch(nationalizeUrl).then(res => res.json())
  ]);

  // Validation
  if (!genderRes.gender || genderRes.count === 0) {
    throw { status: 502, externalApi: 'Genderize' };
  }
  if (agifyRes.age === null) {
    throw { status: 502, externalApi: 'Agify' };
  }
  if (!nationalizeRes.country || nationalizeRes.country.length === 0) {
    throw { status: 502, externalApi: 'Nationalize' };
  }

  // Classification
  let age_group;
  const age = agifyRes.age;
  if (age <= 12) age_group = 'child';
  else if (age <= 19) age_group = 'teenager';
  else if (age <= 59) age_group = 'adult';
  else age_group = 'senior';

  // Country with highest probability
  const topCountry = nationalizeRes.country.reduce((prev, current) => 
    (prev.probability > current.probability) ? prev : current
  );

  return {
    gender: genderRes.gender,
    gender_probability: genderRes.probability,
    sample_size: genderRes.count,
    age: age,
    age_group: age_group,
    country_id: topCountry.country_id,
    country_probability: topCountry.probability
  };
};
