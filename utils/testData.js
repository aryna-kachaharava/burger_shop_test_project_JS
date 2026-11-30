import { faker } from '@faker-js/faker';

export function generateUserData() {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  return {
    fullName: `${firstName} ${lastName}`,
    email: faker.internet.email({ firstName, lastName, provider: 'test.com' }).toLowerCase(),
    password: `${faker.internet.password({ length: 10 })}1!`,
    phone: `+48${faker.string.numeric(9)}`,
    address: faker.location.streetAddress(),
    note: faker.lorem.sentence(3),
  };
}

export function generateContactInquiry() {
  return {
    name: faker.person.fullName(),
    email: faker.internet.email().toLowerCase(),
    subject: faker.lorem.words(3),
    message: faker.lorem.sentence(8),
  };
}
export function generateCalorieProfile() {
  const currentWeight = faker.number.int({ min: 70, max: 95 });
  const targetWeight = currentWeight - faker.number.int({ min: 5, max: 12 });

  return {
    currentWeight: String(currentWeight),
    targetWeight: String(targetWeight),
    height: String(faker.number.int({ min: 155, max: 190 })),
    age: String(faker.number.int({ min: 20, max: 50 })),
    gender: faker.helpers.arrayElement(['Male', 'Female']),
  };
}
export function generateInvalidCredentials() {
  return {
    email: faker.internet.email({ provider: 'invalid-domain.test' }).toLowerCase(),
    password: faker.internet.password({ length: 12 }),
  };
}