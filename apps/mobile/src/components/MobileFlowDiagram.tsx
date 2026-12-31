import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Line, Polygon, Rect, Text as SvgText } from 'react-native-svg';
import { FlowEdgeDef, FlowNodeDef } from '@devvisual/shared';
import { colors } from '../theme/colors';

interface MobileFlowDiagramProps {
  nodes: FlowNodeDef[];
  edges: FlowEdgeDef[];
  activeNodeId?: string;
}

const NODE_WIDTH = 132;
const NODE_HEIGHT = 56;
const GAP = 34;

export function MobileFlowDiagram({
  nodes,
  edges,
  activeNodeId,
}: MobileFlowDiagramProps) {
  const totalWidth = Math.max(nodes.length * (NODE_WIDTH + GAP) + 24, 360);
  const height = 104;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.hint}>Swipe horizontally to inspect execution flow</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Svg width={totalWidth} height={height}>
          {nodes.map((node, index) => {
            const x = 16 + index * (NODE_WIDTH + GAP);
            const y = 22;
            const isActive = node.id === activeNodeId;
            const hasNext = index < nodes.length - 1;
            const edgeLabel = edges[index]?.label ?? '';

            return (
              <React.Fragment key={node.id}>
                <Rect
                  x={x}
                  y={y}
                  width={NODE_WIDTH}
                  height={NODE_HEIGHT}
                  rx={12}
                  fill={isActive ? '#1C2545' : colors.card}
                  stroke={isActive ? colors.primaryLight : colors.border}
                  strokeWidth={isActive ? 2.2 : 1.2}
                />
                <SvgText
                  x={x + NODE_WIDTH / 2}
                  y={y + 24}
                  fontSize={11}
                  fontWeight="700"
                  fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                  textAnchor="middle"
                >
                  {node.label}
                </SvgText>
                <SvgText
                  x={x + NODE_WIDTH / 2}
                  y={y + 42}
                  fontSize={9}
                  fill={isActive ? colors.primaryLight : colors.textDim}
                  textAnchor="middle"
                >
                  {node.kind.toUpperCase()}
                </SvgText>

                {hasNext && (
                  <>
                    <Line
                      x1={x + NODE_WIDTH}
                      y1={y + NODE_HEIGHT / 2}
                      x2={x + NODE_WIDTH + GAP - 7}
                      y2={y + NODE_HEIGHT / 2}
                      stroke={isActive ? colors.primaryLight : colors.border}
                      strokeWidth={2}
                    />
                    <Polygon
                      points={`${x + NODE_WIDTH + GAP - 8},${y + NODE_HEIGHT / 2 - 4} ${x + NODE_WIDTH + GAP - 1},${y + NODE_HEIGHT / 2} ${x + NODE_WIDTH + GAP - 8},${y + NODE_HEIGHT / 2 + 4}`}
                      fill={isActive ? colors.primaryLight : colors.border}
                    />
                    {edgeLabel ? (
                      <SvgText
                        x={x + NODE_WIDTH + GAP / 2}
                        y={y + 18}
                        fontSize={8}
                        fill={colors.textMuted}
                        textAnchor="middle"
                      >
                        {edgeLabel}
                      </SvgText>
                    ) : null}
                  </>
                )}
              </React.Fragment>
            );
          })}
        </Svg>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingVertical: 10,
  },
  hint: {
    fontSize: 10,
    color: colors.textDim,
    paddingHorizontal: 14,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    fontWeight: '600',
  },
});
