-- Inserir usuários iniciais (apenas se não existirem)
INSERT INTO users (id, name, email, password_hash, role, created_at, last_activity)
VALUES
    ('1', 'Admin Master', 'GesildoADM@gmail.com', 'hashed_password_for_3360', 'admin', NOW(), NOW()),
    ('4', 'Novo Administrador', 'novo.admin@example.com', 'hashed_password_for_adminpass', 'admin', NOW(), NOW()),
    ('5', 'Novo Operador', 'isac@gmail.com', 'hashed_password_for_3360', 'operator', NOW(), NOW())
ON CONFLICT (email) DO NOTHING;

-- Inserir docas iniciais (apenas se não existirem)
INSERT INTO docks (id, name, status)
SELECT gen_random_uuid(), LPAD(generate_series(1, 50)::TEXT, 2, '0'), 'available'
WHERE NOT EXISTS (SELECT 1 FROM docks)
ON CONFLICT (name) DO NOTHING;
