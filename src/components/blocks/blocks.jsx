import PropTypes from 'prop-types';
import classNames from 'classnames';
import React from 'react';
import Box from '../box/box.jsx';
import styles from './blocks.css';
const BlocksComponent = props => {
    const {
        containerRef,
        dragOver,
        layoutPending,
        paletteCollapsed,
        paletteAnimating,
        paletteFlyoutWidth,
        paletteMaxWidth,
        onPaletteKeyDown,
        paletteResizing,
        paletteResizeDisabled,
        paletteToggleTitle,
        onTogglePalette,
        onPaletteResizePointerDown,
        ...componentProps
    } = props;
    return (
        <Box
            className={classNames(styles.blocks, {
                [styles.dragOver]: dragOver,
                [styles.layoutPending]: layoutPending,
                [styles.paletteCollapsed]: paletteCollapsed,
                [styles.paletteAnimating]: paletteAnimating,
                [styles.paletteResizing]: paletteResizing
            })}
            {...componentProps}
            componentRef={containerRef}
        >
            {onTogglePalette && onPaletteResizePointerDown ? (
                <div
                    role="separator"
                    aria-orientation="vertical"
                    aria-disabled={paletteResizeDisabled}
                    aria-label={paletteToggleTitle}
                    aria-valuemin={0}
                    aria-valuemax={paletteMaxWidth}
                    aria-valuenow={paletteCollapsed ? 0 : Math.min(paletteFlyoutWidth, paletteMaxWidth)}
                    tabIndex={0}
                    onDoubleClick={onTogglePalette}
                    onKeyDown={onPaletteKeyDown}
                    className={classNames(styles.paletteResizeHandle, {
                        [styles.paletteResizeHandleDisabled]: paletteResizeDisabled
                    })}
                    onPointerDown={paletteResizeDisabled ? null : onPaletteResizePointerDown}
                />
            ) : null}
        </Box>
    );
};
BlocksComponent.propTypes = {
    containerRef: PropTypes.func,
    dragOver: PropTypes.bool,
    layoutPending: PropTypes.bool,
    paletteCollapsed: PropTypes.bool,
    paletteAnimating: PropTypes.bool,
    paletteFlyoutWidth: PropTypes.number,
    paletteMaxWidth: PropTypes.number,
    onPaletteKeyDown: PropTypes.func,
    paletteResizing: PropTypes.bool,
    paletteResizeDisabled: PropTypes.bool,
    paletteToggleTitle: PropTypes.string,
    onTogglePalette: PropTypes.func,
    onPaletteResizePointerDown: PropTypes.func
};
export default BlocksComponent;
