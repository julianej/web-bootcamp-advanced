describe('PATCH /threads/:id validation', () => {
  let threadId: string;

  beforeEach(async () => {
    const response = await request(app.getHttpServer())
      .post('/threads')
      .send({
        title: 'Original title',
        author: 'pixelpirate',
        body: 'Original body',
      })
      .expect(201);

    threadId = response.body.id;
  });

  it('should reject a null title', async () => {
    await request(app.getHttpServer())
      .patch(`/threads/${threadId}`)
      .send({ title: null })
      .expect(400);
  });

  it('should reject a null body', async () => {
    await request(app.getHttpServer())
      .patch(`/threads/${threadId}`)
      .send({ body: null })
      .expect(400);
  });

  it('should reject a title containing only spaces', async () => {
    await request(app.getHttpServer())
      .patch(`/threads/${threadId}`)
      .send({ title: '   ' })
      .expect(400);
  });

  it('should accept an empty object', async () => {
    await request(app.getHttpServer())
      .patch(`/threads/${threadId}`)
      .send({})
      .expect(200);
  });
});