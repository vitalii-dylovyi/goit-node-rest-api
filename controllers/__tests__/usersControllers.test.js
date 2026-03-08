import { jest } from '@jest/globals';

const mockFindByEmail = jest.fn();
const mockLogin = jest.fn();

await jest.unstable_mockModule('../../services/usersServices.js', () => ({
  default: {
    findByEmail: mockFindByEmail,
    login: mockLogin,
  },
}));

const { login } = await import('../usersControllers.js');

describe('login controller', () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    jest.clearAllMocks();
    req = {
      body: {
        email: 'example@example.com',
        password: 'examplepassword',
      },
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    next = jest.fn();
  });

  it('should return status 200 on successful login', async () => {
    const user = {
      id: 1,
      email: 'example@example.com',
      subscription: 'starter',
      avatarURL: null,
    };
    mockFindByEmail.mockResolvedValue(user);
    mockLogin.mockResolvedValue({
      token: 'exampletoken',
      user,
    });

    await login(req, res, next);

    expect(res.status).toHaveBeenCalledWith(200);
  });

  it('should return token in response on successful login', async () => {
    const user = {
      id: 1,
      email: 'example@example.com',
      subscription: 'starter',
      avatarURL: null,
    };
    mockFindByEmail.mockResolvedValue(user);
    mockLogin.mockResolvedValue({
      token: 'exampletoken',
      user,
    });

    await login(req, res, next);

    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        token: 'exampletoken',
      })
    );
  });

  it('should return user object with email and subscription of type String', async () => {
    const user = {
      id: 1,
      email: 'example@example.com',
      subscription: 'starter',
      avatarURL: null,
    };
    mockFindByEmail.mockResolvedValue(user);
    mockLogin.mockResolvedValue({
      token: 'exampletoken',
      user,
    });

    await login(req, res, next);

    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        user: expect.objectContaining({
          email: 'example@example.com',
          subscription: 'starter',
        }),
      })
    );
    const callArg = res.json.mock.calls[0][0];
    expect(typeof callArg.user.email).toBe('string');
    expect(typeof callArg.user.subscription).toBe('string');
  });
});
