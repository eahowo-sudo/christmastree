-- Create trees table
CREATE TABLE IF NOT EXISTS trees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create ornaments table
CREATE TABLE IF NOT EXISTS ornaments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tree_id UUID REFERENCES trees(id) ON DELETE CASCADE,
    ornament_type INTEGER CHECK (ornament_type BETWEEN 1 AND 10),
    message VARCHAR(60) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE trees ENABLE ROW LEVEL SECURITY;
ALTER TABLE ornaments ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Anyone can view trees" ON trees FOR SELECT USING (true);
CREATE POLICY "Anyone can create trees" ON trees FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can view ornaments" ON ornaments FOR SELECT USING (true);
CREATE POLICY "Anyone can create ornaments" ON ornaments FOR INSERT WITH CHECK (
    (SELECT COUNT(*) FROM ornaments WHERE tree_id = NEW.tree_id) < 20
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_ornaments_tree_id ON ornaments(tree_id);
