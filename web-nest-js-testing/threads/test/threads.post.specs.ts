describe('POST /threads/:id/comments validation', () => {
  let threadId: string;

  beforeEach(async () => {
    const response = await request(app.getHttpServer())
      .post('/threads')
      .send({
        title: 'Test thread',
        author: 'pixelpirate',
        body: 'Test body',
      })
      .expect(201);

    threadId = response.body.id;
  });

  it('should reject an author containing only spaces', async () => {
    await request(app.getHttpServer())
      .post(`/threads/${threadId}/comments`)
      .send({
        author: '   ',
        body: 'Valid comment',
      })
      .expect(400);
  });

  it('should reject a body containing only spaces', async () => {
    await request(app.getHttpServer())
      .post(`/threads/${threadId}/comments`)
      .send({
        author: 'pixelpirate',
        body: '   ',
      })
      .expect(400);
  });
});