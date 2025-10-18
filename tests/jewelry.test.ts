import request from 'supertest';
import { app } from '../src/server';

//saves ID of the jewelry created
let jewelryId: number;

describe('Jewelry API', () => {

  // GET all jewelry
  test('GET /api/jewelry should return all jewelry', async () => {
    const response = await request(app).get('/api/jewelry');
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  // POST create a new jewelry
  test('POST /api/jewelry should create a new jewelry item', async () => {
    const newJewelry = {
      name: "Opal Pendant",
      description: "A beautiful opal pendant set in silver.",
      material: "Silver",
      price: 85,
      inStock: true
    };

    const response = await request(app)
      .post('/api/jewelry')
      .send(newJewelry)
      .set('Accept', 'application/json');

    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('name', "Opal Pendant");
    expect(response.body).toHaveProperty('material', "Silver");
    expect(response.body).toHaveProperty('description', "A beautiful opal pendant set in silver.");
    expect(response.body).toHaveProperty('price', 85);
    expect(response.body).toHaveProperty('inStock', true);

    jewelryId = response.body.id; //save for later tests
  });

  // GET by ID
  test('GET /api/jewelry/:id should return specific jewelry', async () => {
    const response = await request(app).get(`/api/jewelry/${jewelryId}`);
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('id', jewelryId);
    expect(response.body).toHaveProperty('name');
    expect(response.body).toHaveProperty('material');
    expect(response.body).toHaveProperty('description');
    expect(response.body).toHaveProperty('price');
    expect(response.body).toHaveProperty('inStock');
  });

  // PUT update jewelry
  test('PUT /api/jewelry/:id should update jewelry', async () => {
    const updatedData = {
      name: "Updated Opal Pendant",
      price: 90
    };

    const response = await request(app)
      .put(`/api/jewelry/${jewelryId}`)
      .send(updatedData);

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('name', "Updated Opal Pendant");
    expect(response.body).toHaveProperty('price', 90);
    expect(response.body).toHaveProperty('description');
    expect(response.body).toHaveProperty('material');
    expect(response.body).toHaveProperty('inStock');
  });

  // DELETE Remove the jewelry
  test('DELETE /api/jewelry/:id should delete jewelry', async () => {
    const response = await request(app).delete(`/api/jewelry/${jewelryId}`);
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('message', 'Jewelry deleted successfully');
  });

  // GET in-stock count recursive

  test('GET /api/jewelry/stats should calculate in-stock count', async () => {
  const response = await request(app).get('/api/jewelry/stock/count');
  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty('inStockCount');
  });

  //error case: invalid route or id
  test('GET /api/jewelry/999 should return 404', async () => {
  const response = await request(app).get('/api/jewelry/999');
  expect(response.statusCode).toBe(404);
  });

  //error case without req fields
  test('POST /api/jewelry without required fields should fail', async () => {
    const response = await request(app)
      .post('/api/jewelry')
      .send({ name: "Test" });
    
    expect(response.statusCode).toBe(400);
  });

});

//npm test 