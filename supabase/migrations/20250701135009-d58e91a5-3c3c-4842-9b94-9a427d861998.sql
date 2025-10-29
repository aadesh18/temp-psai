
-- Add work_order_number column to maintenance_requests table
ALTER TABLE public.maintenance_requests 
ADD COLUMN work_order_number TEXT UNIQUE;

-- Create a function to generate sequential work order numbers
CREATE OR REPLACE FUNCTION generate_work_order_number()
RETURNS TEXT AS $$
DECLARE
    current_year INTEGER;
    next_number INTEGER;
    work_order_number TEXT;
BEGIN
    -- Get current year
    current_year := EXTRACT(YEAR FROM CURRENT_DATE);
    
    -- Get the next sequential number for this year
    SELECT COALESCE(MAX(CAST(SUBSTRING(work_order_number FROM 9) AS INTEGER)), 0) + 1
    INTO next_number
    FROM maintenance_requests 
    WHERE work_order_number LIKE 'WO-' || current_year || '-%';
    
    -- Format as WO-YYYY-NNNN
    work_order_number := 'WO-' || current_year || '-' || LPAD(next_number::TEXT, 4, '0');
    
    RETURN work_order_number;
END;
$$ LANGUAGE plpgsql;

-- Create a trigger to automatically assign work order numbers
CREATE OR REPLACE FUNCTION assign_work_order_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.work_order_number IS NULL THEN
        NEW.work_order_number := generate_work_order_number();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create the trigger
DROP TRIGGER IF EXISTS trigger_assign_work_order_number ON maintenance_requests;
CREATE TRIGGER trigger_assign_work_order_number
    BEFORE INSERT ON maintenance_requests
    FOR EACH ROW
    EXECUTE FUNCTION assign_work_order_number();

-- Update existing records to have work order numbers using a different approach
DO $$
DECLARE
    rec RECORD;
    counter INTEGER := 1;
BEGIN
    FOR rec IN SELECT id FROM maintenance_requests WHERE work_order_number IS NULL ORDER BY created_at LOOP
        UPDATE maintenance_requests 
        SET work_order_number = 'WO-2024-' || LPAD(counter::TEXT, 4, '0')
        WHERE id = rec.id;
        counter := counter + 1;
    END LOOP;
END $$;
