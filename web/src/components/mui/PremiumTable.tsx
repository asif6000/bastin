import { type ReactNode } from 'react';
import {
  Table,
  TableContainer,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  useTheme,
  type TableContainerProps,
} from '@mui/material';

interface PremiumTableProps extends TableContainerProps {
  headers: string[];
  rows: ReactNode[][];
  stickyHeader?: boolean;
}

export function PremiumTable({
  headers,
  rows,
  stickyHeader,
  sx,
  ...props
}: PremiumTableProps) {
  const theme = useTheme();

  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        borderRadius: 3,
        border: `1px solid ${theme.palette.divider}`,
        overflow: 'hidden',
        ...sx,
      }}
      {...props}
    >
      <Table stickyHeader={stickyHeader}>
        <TableHead>
          <TableRow>
            {headers.map((header, i) => (
              <TableCell
                key={i}
                sx={{
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'text.secondary',
                  backgroundColor: theme.palette.mode === 'dark'
                    ? 'rgba(255,255,255,0.03)'
                    : 'rgba(15,23,42,0.02)',
                  borderBottom: `2px solid ${theme.palette.divider}`,
                  whiteSpace: 'nowrap',
                }}
              >
                {header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, rowIndex) => (
            <TableRow
              key={rowIndex}
              sx={{
                '&:hover': {
                  backgroundColor: theme.palette.mode === 'dark'
                    ? 'rgba(255,255,255,0.04)'
                    : 'rgba(37,99,235,0.03)',
                },
                '&:last-child td': { border: 0 },
                transition: 'background-color 0.2s',
              }}
            >
              {row.map((cell, cellIndex) => (
                <TableCell
                  key={cellIndex}
                  sx={{
                    color: 'text.primary',
                    borderBottom: `1px solid ${theme.palette.divider}`,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
