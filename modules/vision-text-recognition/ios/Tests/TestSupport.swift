import CoreGraphics
import CoreText
import Foundation
import ImageIO
import Testing
import UniformTypeIdentifiers

let imageWidth = 1200
let imageHeight = 600

func renderTextImage(lines: [String], fontSize: CGFloat = 72) throws -> CGImage {
    let context = try #require(
        CGContext(
            data: nil,
            width: imageWidth,
            height: imageHeight,
            bitsPerComponent: 8,
            bytesPerRow: 0,
            space: CGColorSpaceCreateDeviceRGB(),
            bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue
        )
    )
    context.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1))
    context.fill(CGRect(x: 0, y: 0, width: imageWidth, height: imageHeight))
    let font = CTFontCreateWithName("Helvetica" as CFString, fontSize, nil)
    for (index, line) in lines.enumerated() {
        let attributed = NSAttributedString(
            string: line,
            attributes: [
                NSAttributedString.Key(kCTFontAttributeName as String): font,
                NSAttributedString.Key(kCTForegroundColorAttributeName as String): CGColor(
                    red: 0,
                    green: 0,
                    blue: 0,
                    alpha: 1
                ),
            ]
        )
        context.textPosition = CGPoint(x: 80, y: imageHeight - 150 - index * 140)
        CTLineDraw(CTLineCreateWithAttributedString(attributed), context)
    }
    return try #require(context.makeImage())
}

func writePNG(_ image: CGImage, orientation: UInt32 = 1) throws -> URL {
    let url = FileManager.default.temporaryDirectory.appendingPathComponent("\(UUID().uuidString).png")
    let destination = try #require(
        CGImageDestinationCreateWithURL(url as CFURL, UTType.png.identifier as CFString, 1, nil)
    )
    CGImageDestinationAddImage(
        destination,
        image,
        [kCGImagePropertyOrientation: orientation] as CFDictionary
    )
    #expect(CGImageDestinationFinalize(destination))
    return url
}

enum StoredRotation: Sendable {
    case halfTurn
    case quarterTurnCounterclockwise
    case quarterTurnClockwise

    var exifOrientation: UInt32 {
        switch self {
        case .halfTurn: CGImagePropertyOrientation.down.rawValue
        case .quarterTurnCounterclockwise: CGImagePropertyOrientation.right.rawValue
        case .quarterTurnClockwise: CGImagePropertyOrientation.left.rawValue
        }
    }

    var angle: CGFloat {
        switch self {
        case .halfTurn: .pi
        case .quarterTurnCounterclockwise: .pi / 2
        case .quarterTurnClockwise: -.pi / 2
        }
    }

    var swapsSides: Bool {
        self != .halfTurn
    }
}

func rotate(_ image: CGImage, by rotation: StoredRotation) throws -> CGImage {
    let width = rotation.swapsSides ? image.height : image.width
    let height = rotation.swapsSides ? image.width : image.height
    let context = try #require(
        CGContext(
            data: nil,
            width: width,
            height: height,
            bitsPerComponent: 8,
            bytesPerRow: 0,
            space: CGColorSpaceCreateDeviceRGB(),
            bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue
        )
    )
    context.translateBy(x: CGFloat(width) / 2, y: CGFloat(height) / 2)
    context.rotate(by: rotation.angle)
    context.draw(
        image,
        in: CGRect(
            x: -CGFloat(image.width) / 2,
            y: -CGFloat(image.height) / 2,
            width: CGFloat(image.width),
            height: CGFloat(image.height)
        )
    )
    return try #require(context.makeImage())
}

func paragraphs(of result: [String: Any]) throws -> [[String: Any]] {
    try #require(result["paragraphs"] as? [[String: Any]])
}

func lines(of result: [String: Any]) throws -> [[String: Any]] {
    try paragraphs(of: result).flatMap { try #require($0["lines"] as? [[String: Any]]) }
}

func lineTexts(of result: [String: Any]) throws -> [String] {
    try lines(of: result).map { try #require($0["text"] as? String) }
}
