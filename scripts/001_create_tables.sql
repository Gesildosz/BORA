-- Tabela de Usuários (para dados adicionais, além do auth.users do Supabase)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT, -- Será gerenciado pelo Supabase Auth, mas mantido para compatibilidade inicial
    role TEXT NOT NULL DEFAULT 'operator', -- 'admin', 'operator'
    created_at TIMESTAMPTZ DEFAULT NOW(),
    last_login TIMESTAMPTZ,
    last_activity TIMESTAMPTZ
);

-- Tabela de Veículos
CREATE TABLE IF NOT EXISTS vehicles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doca TEXT NOT NULL,
    placa TEXT UNIQUE NOT NULL,
    lacre TEXT,
    temperatura TEXT,
    tipo TEXT NOT NULL, -- 'Resfriado', 'Congelado', 'Mista', 'Seca'
    agendamento TIMESTAMPTZ NOT NULL,
    status TEXT NOT NULL, -- 'Em-Descarga', 'Pátio', 'Finalizado'
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de Ocorrências
CREATE TABLE IF NOT EXISTS occurrences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
    tipo_ocorrencia TEXT NOT NULL, -- 'Avaria', 'Falta', 'Sobra', 'Shelf', 'Inversão'
    peso_total_geral NUMERIC(10, 2) NOT NULL,
    registro_data TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de Itens de Ocorrência
CREATE TABLE IF NOT EXISTS occurrence_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    occurrence_id UUID NOT NULL REFERENCES occurrences(id) ON DELETE CASCADE,
    codigo TEXT NOT NULL,
    descricao TEXT NOT NULL,
    sif TEXT,
    validade_etiqueta DATE,
    quantidade INTEGER NOT NULL,
    peso_por_item NUMERIC(10, 2) NOT NULL,
    tipo_peso TEXT NOT NULL, -- 'fixo', 'variavel'
    peso_total_item NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de Docas
CREATE TABLE IF NOT EXISTS docks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT UNIQUE NOT NULL,
    status TEXT NOT NULL, -- 'available', 'occupied', 'scheduled', 'maintenance'
    scheduled_vehicle_id UUID REFERENCES vehicles(id) ON DELETE SET NULL, -- Se o veículo for excluído, a doca fica sem agendamento
    scheduled_time TIMESTAMPTZ,
    estimated_completion TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de Documentos
CREATE TABLE IF NOT EXISTS documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    record_id UUID NOT NULL, -- ID do veículo ou ocorrência
    record_type TEXT NOT NULL, -- 'vehicle' ou 'occurrence'
    filename TEXT NOT NULL,
    file_type TEXT NOT NULL,
    file_size INTEGER NOT NULL,
    upload_date TIMESTAMPTZ DEFAULT NOW(),
    url TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
    -- Não há ON DELETE CASCADE aqui, pois record_id pode ser de diferentes tabelas.
    -- A exclusão de documentos relacionados deve ser tratada na lógica da aplicação.
);

-- Tabela de Histórico de Veículos
CREATE TABLE IF NOT EXISTS vehicle_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
    timestamp TIMESTAMPTZ DEFAULT NOW(),
    status TEXT NOT NULL,
    doca TEXT,
    details TEXT,
    occurrence_id UUID REFERENCES occurrences(id) ON DELETE SET NULL, -- Se a ocorrência for excluída, o link no histórico é removido
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de Dados de Telemetria
CREATE TABLE IF NOT EXISTS telemetry_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
    timestamp TIMESTAMPTZ DEFAULT NOW(),
    current_speed NUMERIC(5, 2) NOT NULL, -- km/h
    idle_time_today INTEGER NOT NULL, -- minutos
    fuel_level INTEGER NOT NULL, -- %
    approximate_location TEXT NOT NULL,
    latitude NUMERIC(10, 7),
    longitude NUMERIC(10, 7),
    created_at TIMESTAMPTZ DEFAULT NOW()
);
